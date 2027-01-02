/**
*  @filename    SharingIsCaring.js
*  @author      icommitdesnet
*  @desc        SoloPlay profiles hand each other the items their builds need
*  @note        Settings are in Settings/SharingConfig.js, the README explains how it works.
*               This file is loaded by the main thread, the ToolsThread and the out of game thread. Only the main
*               thread calls start(), in the others all hooks pass through.
*
*/

/** @type {SharingIsCaring} */
const SharingIsCaring = (function () {
  /**
   * copydata mode of all our messages
   */
  const MODE = 90;
  const LOG_FILE = "logs/SharingLog.txt";
  /**
   * Start of the pickit line of items that we only have until the others were asked
   */
  const FOR_OTHERS = "Sharing is Caring: ";
  const FILE_PREFIX = "Sharing.";
  const ANSWER_TIMEOUT = 1000;
  /**
   * For items that are still on the ground: we play on meanwhile, so busy profiles can take longer
   */
  const GROUND_ANSWER_TIMEOUT = Time.minutes(1);
  /**
   * Out of game there is time, and the host only answers between two actions
   */
  const VISIT_TIMEOUT = Time.seconds(5);
  const GUEST_TIMEOUT = Time.minutes(3);
  const HOST_TIMEOUT = Time.seconds(20);
  /**
   * How long an accepted offer blocks further ones for the slot, until it shows up in the finder's file
   */
  const ACCEPT_HOLD = Time.minutes(2);
  /**
   * Profiles that didn't play for this long are ignored
   */
  const PEER_MAX_AGE = Time.minutes(24 * 60);
  /**
   * Items for the time being with an item level this far below our level aren't worth picking up
   */
  const MAX_ILVL_GAP = 25;

  /** @type {SharingConfig} */
  const config = (function () {
    const settings = {
      mode: "off",
      profiles: [],
      maxReserved: 3,
      maxRunes: 5,
      expireGames: 3,
      upgrades: { enabled: true, minLevel: 40, minGain: 0.3 },
    };

    const file = "libs/SoloPlay/Settings/SharingConfig.js";
    // setup doesn't have to run again after an update
    if (!FileTools.exists(file)) {
      try {
        FileTools.writeText(file, FileTools.readText("libs/SoloPlay/+setup/SharingConfig.js"));
      } catch (e) {
        console.warn("Sharing is Caring: failed to create " + file);
      }
    }

    if (FileTools.exists(file)) {
      const user = require("../Settings/SharingConfig");
      const upgrades = Object.assign({}, settings.upgrades, user.upgrades);
      Object.assign(settings, user, { upgrades: upgrades });
    }

    return settings;
  })();

  /**
   * true in the main thread of a normal game
   */
  let started = false;
  let busy = false;
  let written = "";

  /** @type {Map<string, SharingPeer>} */
  const peers = new Map();
  /** @type {SharingReservation[]} */
  let reservations = [];
  /** @type {Map<number, SharingReservation>} Reserved items in this game */
  const reserved = new Map();
  /** @type {Map<number, { peer: string, line: string } | null>} Item on the ground -> who might want it and why */
  const groundMatches = new Map();
  /** @type {Map<number, boolean>} Items only picked up for others that nobody was asked about yet -> is it a rune */
  const pickedForOthers = new Map();
  /** @type {Map<number, SharingGroundOffer>} Items the others were asked about before picking them up */
  const groundOffers = new Map();
  /** Are we on the way back to an item? */
  let collecting = false;
  /** @type {Set<number>} Items on the ground that are meant for the other profile */
  const dropped = new Set();
  /** @type {Set<number>} Items the others were already asked about. Everything gets one chance, when it is found. */
  const offered = new Set();
  /** @type {Set<string>} "profile:classid:quality" that got a no, so more of the same aren't picked up */
  const declined = new Set();
  /** @type {Set<string>} */
  const logged = new Set();
  /** @type {Map<string, number>} Slot -> tick of our last yes */
  const accepted = new Map();
  /** @type {Map<string, runeword | null>} File in BuildFiles/Runewords -> its recipe */
  const recipes = new Map();

  /** @type {SharingMessage[]} */
  const offers = [];
  /** @type {Map<string, SharingMessage>} "id:profile" -> answer */
  const answers = new Map();
  let offerId = 0;

  /** @type {{ profile: string, tick: number } | null} The profile that was told to join us */
  let guest = null;
  /** @type {{ partner: string, here: boolean, drop: SharingMessage | null, picked: SharingMessage | null } | null} */
  let session = null;
  /** @type {SharingMessage | null} Out of game: the game we may join */
  let invitation = null;
  /** @type {string[]} As a guest: the wish list of our last game, no pickit lines are loaded during a visit */
  let guestWants = [];
  /** @type {Set<string>} Out of game: profiles already tried since our last game */
  const visited = new Set();
  /** Out of game: when we came back from the last visit, 0 if there was none since the window started */
  let lastVisitTick = 0;

  /**
   * @param {string} profile
   * @returns {string}
   */
  const filePath = function (profile) {
    return "logs/" + FILE_PREFIX + profile + ".json";
  };

  /**
   * @param {string} path
   * @returns {SharingFile | null} null if it doesn't exist or is just being written
   */
  const readFile = function (path) {
    try {
      return FileTools.exists(path) ? JSON.parse(FileTools.readText(path)) : null;
    } catch (e) {
      return null;
    }
  };

  /**
   * @param {string} profile
   * @returns {boolean}
   */
  const isMember = function (profile) {
    return !config.profiles.length || config.profiles.some(function (name) {
      return String.isEqual(name, profile);
    });
  };

  /** @returns {boolean} */
  const isEnabled = function () {
    return config.mode !== "off" && isMember(me.profile);
  };

  /** @returns {boolean} */
  const isSharing = function () {
    return started && config.mode === "on";
  };

  /**
   * @param {string} text
   * @param {string} [once] - write it only once per game for this key
   */
  const log = function (text, once) {
    if (once) {
      if (logged.has(once)) return;
      logged.add(once);
    }
    console.log("ÿc8Sharing is Caringÿc0 :: " + text);
    try {
      const line = new Date().toISOString().slice(0, 19).replace("T", " ") + " [" + me.profile + "] " + text + "\n";
      FileTools.appendText(LOG_FILE, line);
    } catch (e) {
      console.error(e);
    }
  };

  /**
   * Write it to the log and to the manager's console. The log goes by profiles, the console by characters and games.
   * @param {string} text
   * @param {string} [consoleText] - if it differs
   */
  const announce = function (text, consoleText) {
    log(text);
    D2Bot.printToConsole("Sharing is Caring: " + (consoleText || text), sdk.colors.D2Bot.DarkGold);
  };

  /**
   * Like Item.logItem, so the manager shows the item's picture. That one leaves out bases and most gear.
   * @param {string} text
   * @param {ItemUnit} item
   */
  const announceItem = function (text, item) {
    const lastArea = DataFile.getStats().lastArea;
    D2Bot.printToItemLog({
      title: new Date().dateStamp().replace(/\//g, "-") + " Sharing is Caring: " + text,
      description: (Item.getItemDesc(item) || "") + (lastArea ? "\n\\xffc0Area: " + lastArea : "")
        + "$" + (item.ethereal ? ":eth" : ""),
      image: Item.getItemCode(item),
      textColor: item.quality,
      itemColor: item.getColor() || -1,
      invTrans: getBaseStat("items", item.classid, "InvTrans") || 0,
      header: "",
      sockets: Item.getItemSockets(item),
    });
  };

  /**
   * The console is only visible in the game window, so errors go to the log too, each one once per game
   * @param {string} what - what didn't work
   * @param {Error} error
   */
  const logError = function (what, error) {
    console.error(error);
    const stack = String(error.stack || "").split("\n")
      .map(line => line.trim())
      .filter(line => line && !line.includes(String(error)))
      .slice(0, 4)
      .join(" < ");
    log(what + ": " + error + (stack ? " (" + stack + ")" : ""), what + error);
  };

  /**
   * Whether it arrived can't be told: d2bsng's sendCopyData returns 0 for delivered messages too. Only an answer counts.
   * @param {string} profile
   * @param {SharingMessage} message
   */
  const send = function (profile, message) {
    message.from = me.profile;
    sendCopyData(null, profile, MODE, JSON.stringify(message));
  };

  // ########################################## //
  /* ##### What this profile's build needs ##### */
  // ########################################## //

  /** @returns {{ rule: any[], text: string }[]} The final build's pickit lines, including merc and switch gear */
  const getFinalLines = function () {
    const buildFile = SetUp._buildTemplate.split("/").last();
    /** @param {NTIPList} source */
    const toLines = function (source) {
      return source.list.map(function (rule, index) {
        return { rule: rule, text: source.strArray[index].string, file: source.strArray[index].file };
      });
    };
    const lines = toLines(NTIP.SoloList).filter(function (line) {
      return line.file.toLowerCase().includes(buildFile);
    });

    return lines.length ? lines : toLines(NTIP.FinalGear);
  };

  /**
   * @param {ItemUnit} item
   * @param {any[]} rule
   * @returns {boolean} for an unidentified item whether it could turn out to match
   */
  const matchesRule = function (item, rule) {
    try {
      const match = NTIP._evaluateRuleMatch(item, rule[0], rule[1]);
      return match === 1 || (match === -1 && !item.identified);
    } catch (e) {
      return false;
    }
  };

  /** @returns {ItemUnit[]} Everything we and the merc have */
  const getOwnedGear = function () {
    const merc = me.expansion ? Mercenary.getScoringMerc() : null;
    return me.getItemsEx().concat(merc ? merc.getItemsEx() : []);
  };

  /**
   * The part of a pickit line that describes the item, as other profiles can use it: they have other values for me.*
   * @param {string} text
   * @returns {string}
   */
  const toSharedLine = function (text) {
    return text.split("//")[0].toLowerCase()
      .split("#").slice(0, 2).join("#").replace(/[\s#]+$/, "")
      .replace(/\[charlvl\]/g, String(me.charlvl))
      .replace(/\bme\.(\w+)/g, function (match, property) {
        const value = me[property];
        return typeof value === "number" || typeof value === "boolean" ? String(value) : "undefined";
      });
  };

  /**
   * @param {any[]} rule
   * @returns {boolean} false if we already have as many as the line's [maxquantity]
   */
  const isQuantityOpen = function (rule) {
    const limit = rule[2] && rule[2].MaxQuantity;
    return !limit || NTIP.CheckQuantityOwned(rule[0] || null, rule[1] || null) < limit;
  };

  /** @returns {string[]} Final build pickit lines we don't have an item for */
  const getOpenLines = function () {
    const owned = getOwnedGear();
    return getFinalLines()
      .filter(function (line) {
        return !owned.some(function (item) {
          return item.identified && matchesRule(item, line.rule);
        });
      })
      .map(function (line) {
        return line.text;
      });
  };

  /**
   * @param {ItemUnit} [item]
   * @returns {number[]} classids of the final charms we still need, only those the item qualifies for if one is given
   */
  const getOpenCharms = function (item) {
    if (me.classic) return [];
    const finalCharms = Check.finalBuild().finalCharms;
    return Object.keys(finalCharms)
      .filter(function (key) {
        const have = me.data.charms[key] && me.data.charms[key].have;
        if (have && have.length >= finalCharms[key].max) return false;
        return !item || (item.classid === finalCharms[key].classid && finalCharms[key].stats(item));
      })
      .map(function (key) {
        return finalCharms[key].classid;
      });
  };

  // ################################# //
  /* ##### Runes and runeword bases ##### */
  // ################################# //

  /**
   * @param {ItemUnit} item
   * @returns {boolean}
   */
  const isRune = function (item) {
    return item.itemType === sdk.items.type.Rune;
  };

  /**
   * @param {number} type
   * @returns {boolean} Can only one class wear it? Scepters, staves and wands aren't bound to one.
   */
  const isClassType = function (type) {
    return getBaseStat("itemtypes", type, "class") !== 255;
  };

  /**
   * @param {ItemUnit} item
   * @returns {boolean} an empty base for a runeword, they take at least two runes. Class items may still need their
   * sockets, because good ones are rare.
   */
  const isEmptyBase = function (item) {
    if (!item.isBaseType || item.getItemsEx().length) return false;
    return item.sockets > 1 || (item.sockets === 0 && isClassType(item.itemType)
      && getBaseStat("items", item.classid, "gemsockets") > 1);
  };

  /**
   * @param {string} file - as noted by NTIP.buildList
   * @returns {string} the name if it is one of the files in BuildFiles/Runewords, otherwise ""
   */
  const getRunewordFile = function (file) {
    const match = file.match(/[\w-]+\.js/);
    return match && FileTools.exists("libs/SoloPlay/BuildFiles/Runewords/" + match[0]) ? match[0] : "";
  };

  /**
   * @param {string} file
   * @param {number[]} runes - every rune the file has a pickit line for
   * @returns {runeword | null}
   */
  const getRecipe = function (file, runes) {
    if (!recipes.has(file)) {
      recipes.set(file, Object.values(Runeword).find(function (recipe) {
        return !!recipe && Array.isArray(recipe.runes)
          && recipe.runes.every(rune => runes.includes(rune))
          && runes.every(rune => recipe.runes.includes(rune));
      }) || null);
    }
    return recipes.get(file);
  };

  /**
   * Hammerdin and Bone make Spirits until one has perfect rolls. The others help them out with bases for that, but
   * low runes for hundreds of tries would never end, so they use the ones they find themselves.
   * @returns {boolean} Do we only want another Spirit shield for better rolls?
   */
  const isRollingSpirit = function () {
    const Spirit = sdk.locale.items.Spirit;
    if (!["Hammerdin", "Bone"].includes(SetUp.finalBuild)) return false;
    if (me.equipped.get(sdk.body.LeftArm).prefixnum !== Spirit) return false;
    // the second one, on the weapon switch with Call to Arms, isn't another try
    return me.equipped.get(sdk.body.RightArmSecondary).prefixnum !== sdk.locale.items.CalltoArms
      || me.equipped.get(sdk.body.LeftArmSecondary).prefixnum === Spirit;
  };

  /**
   * How many of each rune our runewords take. The class configs only load the runewords that are still useful to us,
   * so their pickit lines are what we need. Runes for cube recipes and for socketing other items don't count.
   * @returns {{ needs: Map<number, number>, others: any[][] }} others: pickit rules that want runes for something else
   */
  const getRuneNeeds = function () {
    /** @type {Map<string, { classid: number, limit: number, active: boolean }[]>} */
    const files = new Map();
    /** @type {any[][]} */
    const others = [];

    NTIP.NoTier.strArray.forEach(function (info, index) {
      const line = info.string.toLowerCase();
      const name = line.match(/\[name\]\s*==\s*([a-z]+rune)\b/);
      if (!name || !NTIPAliasClassID.hasOwnProperty(name[1])) return;
      const rule = NTIP.NoTier.list[index];
      const file = getRunewordFile(info.file);
      if (!file) {
        others.push(rule);
        return;
      }
      const classid = NTIPAliasClassID[name[1]];
      const limit = line.match(/\[(?:maxquantity|mq)\]\s*==\s*(\d+)/);
      !files.has(file) && files.set(file, []);
      files.get(file).push({
        classid: classid,
        limit: limit ? Number(limit[1]) : 0,
        // some lines only count in one difficulty, the rune isn't kept in the others
        // @ts-ignore - all that the rule reads
        active: matchesRule({ classid: classid, identified: true }, rule),
      });
    });

    // the common runes are collected once for all runewords, the expensive ones for each of them
    /** @type {Map<number, number>} */
    const limited = new Map();
    /** @type {Map<number, number>} */
    const needs = new Map();
    /** @type {runeword[]} */
    const known = [];

    files.forEach(function (lines, file) {
      const recipe = getRecipe(file, lines.map(line => line.classid));
      recipe && known.push(recipe);
      if (file === "SpiritShield.js" && isRollingSpirit()) return;
      lines.forEach(function (line) {
        if (!line.active) return;
        if (line.limit) {
          limited.set(line.classid, Math.max(limited.get(line.classid) || 0, line.limit));
          return;
        }
        const count = recipe ? recipe.runes.filter(rune => rune === line.classid).length : 1;
        needs.set(line.classid, (needs.get(line.classid) || 0) + count);
      });
    });

    // runewords without pickit lines for their runes, e.g. Insight: SoloPlay collects those once it has the base
    Config.MakeRunewords && Config.Runewords.forEach(function (entry) {
      const recipe = entry[0];
      if (known.includes(recipe) || isNaN(entry[1]) || !Runewords.getBase(recipe, entry[1], entry[2] || 0)) return;
      known.push(recipe);
      recipe.runes.forEach(function (rune) {
        if (rune < sdk.items.runes.El || rune > sdk.items.runes.Zod) return;
        const count = recipe.runes.filter(el => el === rune).length;
        limited.set(rune, Math.max(limited.get(rune) || 0, count));
      });
    });

    limited.forEach(function (count, rune) {
      needs.set(rune, (needs.get(rune) || 0) + count);
    });

    return { needs: needs, others: others };
  };

  /** @returns {ItemUnit[]} Runes that aren't promised to someone else */
  const getOwnRunes = function () {
    return me.getItemsEx().filter(function (item) {
      return isRune(item) && item.isInStorage && !reserved.has(item.gid);
    });
  };

  /** @returns {Map<number, number>} classid -> how many we still need for runewords */
  const getMissingRunes = function () {
    const missing = new Map();
    if (me.classic || !Config.MakeRunewords) return missing;
    const owned = getOwnRunes();
    getRuneNeeds().needs.forEach(function (count, classid) {
      const open = count - owned.filter(item => item.classid === classid).length;
      open > 0 && missing.set(classid, open);
    });
    return missing;
  };

  /**
   * Which of our runes are for runewords we still want to make, and which we don't need for anything. What only the
   * cube or other pickit rules use is in neither of them.
   * @returns {{ needed: Set<number>, spare: Set<number> }} gids
   */
  const sortRunes = function () {
    /** @type {Set<number>} */
    const needed = new Set();
    /** @type {Set<number>} */
    const spare = new Set();
    const runes = getOwnRunes();
    if (!runes.length) return { needed: needed, spare: spare };
    const own = getRuneNeeds();
    /** @type {Map<number, number>} */
    const kept = new Map();
    // what a system already uses is kept first
    const inUse = runes.filter(item => Town.systemsKeep(item));
    inUse.concat(runes.filter(item => !inUse.includes(item))).forEach(function (item) {
      const count = kept.get(item.classid) || 0;
      if (inUse.includes(item) ? Runewords.keepItem(item) : count < (own.needs.get(item.classid) || 0)) {
        kept.set(item.classid, count + 1);
        needed.add(item.gid);
      } else if (!inUse.includes(item) && !own.others.some(rule => matchesRule(item, rule))) {
        spare.add(item.gid);
      }
    });
    return { needed: needed, spare: spare };
  };

  /** @returns {Set<number>} gids of the runes we don't need ourselves */
  const getSpareRunes = function () {
    return sortRunes().spare;
  };

  /**
   * Bases for runewords we want to make and have no base for yet
   * @returns {SharingBase[]}
   */
  const getWantedBases = function () {
    const upgrades = config.upgrades;
    if (me.classic || !Config.MakeRunewords || !upgrades.enabled || me.charlvl < upgrades.minLevel) return [];
    const stored = me.getItemsEx().filter(function (item) {
      return item.isInStorage && !reserved.has(item.gid) && isEmptyBase(item);
    });
    const entries = Config.Runewords.filter(function (entry) {
      return !isNaN(entry[1]) && entry[0].reqLvl <= me.charlvl && !entry[0].ladderRestricted();
    });
    const done = entries
      .filter(function (entry) {
        return stored.some(function (item) {
          return item.classid === Number(entry[1]) && !!Runewords.getBase(entry[0], item, entry[2] || 0);
        });
      })
      .map(entry => entry[0]);

    return entries
      .filter(entry => !done.includes(entry[0]))
      .map(function (entry) {
        return {
          classid: Number(entry[1]), sockets: entry[0].sockets, eth: entry[2] || 0, runeword: entry[0].name,
        };
      })
      .filter(function (base, index, list) {
        return list.findIndex(function (el) {
          return el.classid === base.classid && el.sockets === base.sockets && el.eth === base.eth
            && el.runeword === base.runeword;
        }) === index;
      });
  };

  /**
   * @param {ItemUnit} item
   * @param {SharingBase[]} bases
   * @returns {SharingBase[]} the wanted bases this item can be, without those for runewords that can't be better than
   * what we wear
   */
  const getMatchingBases = function (item, bases) {
    if (!isEmptyBase(item)) return [];
    const { canBeBetter } = require("../Modules/RunewordPreview");
    return bases.filter(function (base) {
      return base.classid === item.classid && (base.sockets === item.sockets || item.sockets === 0)
        && (!base.eth || (base.eth === Roll.Eth) === !!item.ethereal)
        && canBeBetter(item, Runeword.findByName(base.runeword));
    });
  };

  /**
   * The same comparison Town.wouldSell uses to keep a base
   * @param {ItemUnit} item
   * @returns {boolean}
   */
  const isBetterBase = function (item) {
    const { betterBaseThanWearing, betterThanStashed } = require("../Modules/ItemUtils");
    return betterThanStashed(item, false) || betterBaseThanWearing(item, false);
  };

  /**
   * Is it worth taking this base from another profile? If we already wear what we would make in it, only a better base
   * than the worn one is. That there is none in our stash is no reason to take a worse one.
   * @param {ItemUnit} item
   * @param {SharingBase[]} matches - from getMatchingBases
   * @returns {boolean}
   */
  const isUsefulBase = function (item, matches) {
    if (!matches.length) return false;
    const wornNames = Item.getBodyLoc(item).map(loc => me.equipped.get(loc).prefixnum);
    const wearsAll = matches.every(function (base) {
      return wornNames.includes(sdk.locale.items[base.runeword]);
    });
    if (!wearsAll) return isBetterBase(item);
    return require("../Modules/ItemUtils").betterBaseThanWearing(item, false);
  };

  /**
   * @param {ItemUnit} item - one of ours
   * @returns {boolean} Do we need this base ourselves?
   */
  const isOwnBase = function (item) {
    const forRuneword = Config.MakeRunewords && Config.Runewords.some(function (entry) {
      return Number(entry[1]) === item.classid && !!Runewords.getBase(entry[0], item, entry[2] || 0);
    });
    return forRuneword || (Pickit.checkItemOwn(item).result === Pickit.Result.SOLOWANTS && isBetterBase(item));
  };

  /**
   * Add what we can wear to the line, so that the finder doesn't have to know what the line is for
   * @param {string} line - from toSharedLine
   * @returns {string}
   */
  const addRequirements = function (line) {
    const parts = line.split("#");
    parts[0] = "(" + parts[0].trim() + ")"
      + " && [levelreq] <= " + me.charlvl
      + " && [strreq] <= " + me.trueStr
      + " && [dexreq] <= " + me.trueDex
      + " && [level] >= " + Math.max(me.charlvl - MAX_ILVL_GAP, 1);
    return parts.join(" #");
  };

  /**
   * The pickit lines for the bases we want. Which file a line comes from isn't always known, so go by its text.
   * @returns {string[]}
   */
  const getBaseLines = function () {
    const bases = getWantedBases();
    if (!bases.length) return [];
    /** @type {string[]} */
    const lines = [];
    NTIP.NoTier.strArray.forEach(function (info, index) {
      const line = info.string.toLowerCase().replace(/\s+/g, "");
      const sockets = (line.match(/\[sockets\]==\d+/g) || []).map(match => Number(match.split("==")[1]));
      if (!sockets.length) return;
      const words = line.split("#")[0].match(/\w+/g) || [];
      const matches = bases.filter(function (base) {
        const type = getBaseStat("items", base.classid, "type");
        return (sockets.includes(base.sockets) || (sockets.includes(0) && isClassType(type)))
          && words.some(function (word) {
            return (NTIPAliasClassID.hasOwnProperty(word) && NTIPAliasClassID[word] === base.classid)
              || (NTIPAliasType.hasOwnProperty(word) && NTIPAliasType[word] === type);
          });
      });
      if (!matches.length || !isQuantityOpen(NTIP.NoTier.list[index])) return;
      const forClass = matches.some(base => isClassType(getBaseStat("items", base.classid, "type")));
      // some lines take both, but without sockets we only want class items
      lines.push(forClass ? info.string : info.string.replace(/\[sockets\]\s*==\s*0\s*\|\|\s*/gi, ""));
    });
    return lines;
  };

  /** @returns {string[]} The pickit lines for everything we would wear for now */
  const getUpgradeLines = function () {
    const upgrades = config.upgrades;
    if (!upgrades.enabled || me.charlvl < upgrades.minLevel) return [];
    const finalLines = getFinalLines().map(line => line.text);
    return NTIP.SoloList.strArray
      .filter(function (info, index) {
        const line = info.string.toLowerCase();
        return line.includes("[tier]") && !line.includes("quiver") && !finalLines.includes(info.string)
          && isQuantityOpen(NTIP.SoloList.list[index]);
      })
      .map(info => info.string);
  };

  /**
   * @param {number} classid
   * @returns {string} the line for this rune in a wish list
   */
  const getRuneLine = function (classid) {
    return "[name] == " + Object.keys(NTIPAliasClassID).find(function (alias) {
      return alias.endsWith("rune") && NTIPAliasClassID[alias] === classid;
    });
  };

  /**
   * Our wish list: the pickit lines of everything others can find for us. It only says what we want, how to handle an
   * item is up to the finder.
   * @returns {string[]}
   */
  const getWants = function () {
    const runes = Array.from(getMissingRunes().keys()).map(getRuneLine);
    return Array.from(new Set([].concat(
      getOpenLines().map(toSharedLine),
      runes,
      // no requirements, a base may be for the merc
      getBaseLines().map(toSharedLine),
      getUpgradeLines().map(toSharedLine).map(addRequirements)
    )));
  };

  /**
   * How much better or worse the item is than what we wear, 0.3 = 30% better, -0.3 = 30% worse
   * @param {ItemUnit} item
   * @returns {number | null} null if none of our pickit lines gives it a tier
   */
  const getGain = function (item) {
    const isRing = item.itemType === sdk.items.type.Ring;
    const bothHands = item.twoHanded && !me.barbarian;
    return Item.getBodyLoc(item).reduce(function (best, loc) {
      const worn = me.equipped.get(loc);
      let current = Math.max(isRing ? worn.tierScore : worn.tier, 1);
      bothHands && (current += Math.max(me.equipped.get(sdk.body.LeftArm).tier, 0));
      const tier = isRing ? tierscore(item, 1, loc) : NTIP.GetTier(item);
      if (tier <= 0) return best;
      const gain = Math.min((tier - current) / current, 99);
      return best === null ? gain : Math.max(best, gain);
    }, null);
  };

  /**
   * @param {number} gain
   * @returns {string} e.g. +32% or -15%
   */
  const formatGain = function (gain) {
    const percent = Math.round(gain * 100);
    return (percent > 0 ? "+" : "") + percent + "%";
  };

  /**
   * @param {ItemUnit} item
   * @returns {string}
   */
  const getSlot = function (item) {
    if (isRune(item)) return "rune" + item.classid;
    return item.isCharm ? "charm" + item.classid : "slot" + Item.getBodyLoc(item)[0];
  };

  /**
   * @param {string} slot
   * @param {number} [limit] - how many we can use
   * @returns {boolean} true if other profiles already keep enough for this slot
   */
  const isPromised = function (slot, limit) {
    if (accepted.has(slot) && getTickCount() - accepted.get(slot) < ACCEPT_HOLD) return true;
    let count = 0;
    peers.forEach(function (peer) {
      count += peer.data.reservations.filter(function (entry) {
        return entry.slot === slot && String.isEqual(entry.to, me.profile);
      }).length;
    });
    return count >= (limit || (slot === "slot" + sdk.body.RingRight ? 2 : 1));
  };

  /**
   * Do we need this item another profile found?
   * @param {ItemUnit} item
   * @returns {{ value: "final" | "upgrade" | "no", gain: number, slot: string, detail: string }} detail is for the log
   */
  const evaluate = function (item) {
    const slot = getSlot(item);
    const result = { value: "no", gain: 0, slot: slot, detail: "" };

    if (isRune(item)) {
      const missing = getMissingRunes().get(item.classid) || 0;
      missing > 0 && !isPromised(slot, missing) && (result.value = "final");
      return result;
    }

    // our own pickit has to want the base too, otherwise we would sell it again
    const matches = getMatchingBases(item, getWantedBases());
    if (matches.length
      && NTIP.CheckItem(item, NTIP.NoTier) === Pickit.Result.WANTED
      && isUsefulBase(item, matches)
      && !isPromised("base" + item.itemType)) {
      result.slot = "base" + item.itemType;
      result.value = "upgrade";
      return result;
    }

    const wearable = item.isCharm || Item.canEquip(item);
    if (!item.isCharm) {
      const gain = getGain(item);
      result.gain = gain || 0;
      result.detail = (gain === null ? "no tier" : formatGain(gain)) + (wearable ? "" : ", can't wear it");
    }

    if (isPromised(slot)) {
      result.detail += (result.detail ? ", " : "") + "slot already promised";
      return result;
    }

    if (item.isCharm) {
      getOpenCharms(item).length && (result.value = "final");
      return result;
    }

    const isFinal = getFinalLines().some(function (line) {
      return matchesRule(item, line.rule);
    });

    if (isFinal && (
      Item.autoEquipCheck(item, true)
      || (me.expansion && Item.autoEquipCheckMerc(item, true))
      || Item.autoEquipCheckSecondary(item)
    )) {
      result.value = "final";
    } else if (config.upgrades.enabled
      && me.charlvl >= config.upgrades.minLevel
      && result.gain >= config.upgrades.minGain
      && wearable) {
      Item.autoEquipCheck(item) ? result.value = "upgrade" : result.detail += ", autoequip refuses it";
    }

    return result;
  };

  /**
   * @param {MockItemSnapshot} snapshot
   * @returns {ItemUnit}
   */
  const toItem = function (snapshot) {
    const MockItem = require("../Modules/MockItem");
    const item = MockItem.fromSnapshot(snapshot);
    // it belongs to nobody here, and the native getParent can't be called on a mock
    item.getParent = function () {
      return false;
    };
    return item;
  };

  /** @param {SharingMessage} offer */
  const answerOffer = function (offer) {
    let result = { value: "no", gain: 0, slot: "", detail: "error" };
    try {
      result = evaluate(toItem(offer.item));
    } catch (e) {
      logError("Couldn't judge an offered item", e);
    }
    // in log mode nothing arrives, so the slot stays open
    result.value !== "no" && config.mode === "on" && accepted.set(result.slot, getTickCount());
    send(offer.from, {
      type: "answer", id: offer.id, value: result.value, gain: result.gain, slot: result.slot, detail: result.detail
    });
  };

  const answerOffers = function () {
    while (offers.length) {
      answerOffer(offers.shift());
    }
  };

  const getWorker = function () {
    // eslint-disable-next-line no-undef
    return typeof Worker === "object" && Worker || require("../../modules/Worker");
  };

  // ################################ //
  /* ##### Files of all profiles ##### */
  // ################################ //

  /**
   * Read the files of the other profiles that play the same kind of character
   */
  const loadPeers = function () {
    const mine = getRealmKey();
    (dopen("logs/").getFiles() || []).forEach(function (name) {
      if (!name.startsWith(FILE_PREFIX) || !name.endsWith(".json")) return;
      const data = readFile("logs/" + name);
      if (!data || !data.profile || String.isEqual(data.profile, me.profile)) return;

      if (data.realm !== mine || !isMember(data.profile) || Date.now() - data.updated > PEER_MAX_AGE) {
        peers.delete(data.profile);
        return;
      }

      // the wish list of an older version can't be read, but what is reserved stays valid
      data.wants = (data.wants || []).filter(line => typeof line === "string");

      const known = peers.get(data.profile);
      const key = JSON.stringify(data.wants);
      peers.set(data.profile, {
        data: data,
        key: key,
        rules: known && known.key === key
          ? known.rules
          : data.wants.map(function (line) {
            const rule = NTIP.ParseLineInt(line, { line: 1, file: name, string: line });
            return rule ? { rule: rule, line: line, hasQuality: line.includes("[quality]") } : null;
          }).filter(function (entry) {
            return !!entry;
          }),
      });
    });
    groundMatches.clear();
  };

  /** @returns {string} Only characters with the same key can trade */
  const getRealmKey = function () {
    return [me.realm.toLowerCase(), !!me.ladder, !!me.hardcore, !!me.classic].join("|");
  };

  /**
   * gids change between games, so describe the item by what stays the same
   * @param {SharingReservation} entry
   * @param {ItemUnit} item
   */
  const describe = function (entry, item) {
    entry.id = [item.classid, item.quality, item.ilvl, item.prettyPrint].join("|");
    entry.position = [item.location, item.x, item.y].join("|");
    entry.description = item.description || "";
  };

  /**
   * @param {SharingReservation} entry
   * @returns {string} the item's name
   */
  const getName = function (entry) {
    return entry.id.split("|").last().trim();
  };

  /**
   * Write our file if something changed
   * @returns {number} how many pickit lines our wish list has
   */
  const writeOwnFile = function () {
    Array.from(reserved.keys()).forEach(function (gid) {
      const item = me.getItem(-1, -1, gid);
      // our own need comes first, so it may have been used up meanwhile, e.g. a rune
      item ? describe(reserved.get(gid), item) : removeReservation(gid);
    });
    /** @type {SharingFile} */
    const data = {
      profile: me.profile,
      char: me.name,
      realm: getRealmKey(),
      difficulty: Math.max(sdk.difficulty.Difficulties.indexOf(me.data.highestDifficulty), me.diff),
      wants: getWants(),
      // several kinds of final charms share a classid
      charms: Array.from(new Set(getOpenCharms())),
      reservations: reservations,
      updated: 0,
      visit: null,
    };
    const content = JSON.stringify(data);
    if (content !== written) {
      data.updated = Date.now();
      FileAction.write(filePath(me.profile), JSON.stringify(data));
      // it returns true even if the file was locked the whole time
      const saved = readFile(filePath(me.profile));
      if (!saved || saved.updated !== data.updated) throw new Error("the file wasn't written");
      written = content;
    }
    return data.wants.length;
  };

  /**
   * Never throws, a guest still has to be served if this fails. The next town visit tries again.
   * @returns {number} how many pickit lines our wish list has, -1 if it couldn't be published
   */
  const publish = function () {
    try {
      return writeOwnFile();
    } catch (e) {
      logError("Couldn't publish our wish list and reservations", e);
      return -1;
    }
  };

  // ########################## //
  /* ##### Finding a taker ##### */
  // ########################## //

  /**
   * Is the item on the wish list of another profile?
   * @param {ItemUnit} item
   * @param {SharingPeer} peer
   * @returns {string | null} the first pickit line that matches
   */
  const getWantedLine = function (item, peer) {
    const onGround = item.onGroundOrDropping;
    if (item.isCharm) return !onGround && peer.data.charms.includes(item.classid) ? "final charm" : null;
    // lines without a quality would match nearly everything on the ground, runes always have the same
    const anyLine = !onGround || isRune(item);
    const match = peer.rules.find(function (entry) {
      return (anyLine || entry.hasQuality) && matchesRule(item, entry.rule);
    });
    return match ? match.line : null;
  };

  /**
   * Nobody wants magic items that only one class can wear
   * @param {ItemUnit} item
   * @returns {boolean}
   */
  const isMagicClassItem = function (item) {
    return item.quality === sdk.items.quality.Magic && !item.isCharm && isClassType(item.itemType);
  };

  /**
   * Someone who might want an item on the ground
   * @param {ItemUnit} item
   * @returns {{ peer: string, line: string } | null}
   */
  const findGroundMatch = function (item) {
    // gems and jewels are never offered, see getSpareItems
    if (isMagicClassItem(item) || (item.isInsertable && !isRune(item))) return null;
    // some leveling lines allow cracked, crude etc. items, but they aren't offered later
    if (item.quality === sdk.items.quality.LowQuality) return null;
    /** @type {{ peer: string, line: string } | null} */
    let match = null;
    peers.forEach(function (peer, profile) {
      if (match || declined.has([profile, item.classid, item.quality].join(":"))) return;
      const line = getWantedLine(item, peer);
      line && (match = { peer: profile, line: line });
    });
    return match;
  };

  /**
   * @param {ItemUnit} item - no rune
   * @returns {boolean} Is it a kind of item we offer?
   */
  const isShareable = function (item) {
    const qualities = [
      sdk.items.quality.Normal, sdk.items.quality.Superior, sdk.items.quality.Magic,
      sdk.items.quality.Rare, sdk.items.quality.Set, sdk.items.quality.Unique, sdk.items.quality.Crafted
    ];
    return !item.isInsertable && item.sellable && qualities.includes(item.quality) && !isMagicClassItem(item)
      && !!(item.isCharm || Item.getBodyLoc(item).length);
  };

  /**
   * @param {ItemUnit} item
   * @returns {boolean} Do SoloPlay's systems or AutoMule want it?
   */
  const isKeptOtherwise = function (item) {
    const muleFirst = Config.AutoMule.Force.concat(Config.AutoMule.Trigger);
    return Town.systemsKeep(item) || AutoMule.matchItem(item, muleFirst);
  };

  /** @returns {ItemUnit[]} Items we have but don't need ourselves */
  const getSpareItems = function () {
    const spareRunes = getSpareRunes();

    return me.getItemsEx().filter(function (item) {
      if (!item.isInStorage || !item.identified || item.questItem) return false;
      if (isRune(item)) {
        if (!spareRunes.has(item.gid)) return false;
      } else if (!isShareable(item)) {
        return false;
      }
      if (item.isCharm && item.unique) return false;
      if (reserved.has(item.gid)) return false;
      if (item.isInInventory && Storage.Inventory.IsLocked(item, Config.Inventory)) return false;
      if (isKeptOtherwise(item)) return false;
      if (isEmptyBase(item)) return !isOwnBase(item);
      return [Pickit.Result.UNWANTED, Pickit.Result.TRASH, Pickit.Result.WANTED]
        .includes(Pickit.checkItemOwn(item).result);
    });
  };

  /**
   * Runes have their own limit, they are small and would block the space for everything else
   * @param {boolean} rune
   * @param {boolean} [withPicked] - count the items nobody was asked about yet too
   * @returns {boolean}
   */
  const canReserve = function (rune, withPicked) {
    let count = reservations.filter(entry => entry.slot.startsWith("rune") === rune).length;
    withPicked && pickedForOthers.forEach(function (picked) {
      picked === rune && (count += 1);
    });
    return count < (rune ? config.maxRunes : config.maxReserved);
  };

  /**
   * @param {ItemUnit} item
   * @param {SharingMessage} answer
   */
  const reserve = function (item, answer) {
    const peer = peers.get(answer.from);
    const name = item.prettyPrint.trim();
    const reason = " (" + answer.value + (answer.gain ? ", " + formatGain(answer.gain) : "") + ")";

    if (config.mode !== "on") {
      log("Would share " + name + " for " + answer.from + reason, "share" + item.gid);
      return;
    }

    /** @type {SharingReservation} */
    const entry = {
      to: answer.from, toChar: peer.data.char, slot: answer.slot, value: answer.value,
      games: 0, id: "", position: "", description: "",
    };
    describe(entry, item);
    reservations.push(entry);
    reserved.set(item.gid, entry);
    log("Keeping " + name + " for " + answer.from + reason);
    announceItem("Keeping " + name + " for " + peer.data.char + reason, item);
    Item.logger("Kept", item);
  };

  /**
   * @param {ItemUnit} item
   * @returns {SharingFind} what we need to know when the answers are there, a unit on the ground may be gone by then
   */
  const toFind = function (item) {
    return {
      name: item.prettyPrint.trim(), classid: item.classid, quality: item.quality, isBase: isEmptyBase(item),
    };
  };

  /**
   * Log the answers and remember who doesn't want more of the same
   * @param {SharingFind} find
   * @param {string[]} asked
   * @param {(profile: string) => SharingMessage | undefined} getAnswer
   * @returns {SharingMessage[]} everyone who wants it, the best one first
   */
  const judgeAnswers = function (find, asked, getAnswer) {
    /** @type {SharingMessage[]} */
    const replies = [];
    /** @type {string[]} */
    const results = [];
    asked.forEach(function (profile) {
      const answer = getAnswer(profile);
      const detail = answer && answer.detail ? " (" + answer.detail + ")" : "";
      results.push(profile + " " + (answer ? answer.value : "no answer") + detail);
      if (!answer) return;
      if (answer.value === "no") {
        // bases differ by their sockets and stats, so the next one may fit
        !find.isBase && declined.add([profile, find.classid, find.quality].join(":"));
        return;
      }
      replies.push(answer);
    });
    log("Asked about " + find.name + ": " + results.join(", "));
    return replies.sort(compareAnswers);
  };

  /**
   * Ask the other profiles once about everything new that we don't need. No answer counts as a no.
   * @param {boolean} lastChance - the items are sold after this
   */
  const offerItems = function (lastChance) {
    if (!started) return;
    const MockItem = require("../Modules/MockItem");
    /** @type {{ item: ItemUnit, id: number, asked: string[] }[]} */
    const open = [];

    if (config.mode !== "on" || canReserve(true) || canReserve(false)) {
      getSpareItems().forEach(function (item) {
        if (offered.has(item.gid) || (config.mode === "on" && !canReserve(isRune(item)))) return;
        offered.add(item.gid);
        /** @type {string[]} */
        const asked = [];
        let snapshot = null;
        const id = offerId += 1;
        peers.forEach(function (peer, profile) {
          if (!getWantedLine(item, peer)) return;
          snapshot === null && (snapshot = MockItem.snapshot(item));
          send(profile, { type: "offer", id: id, item: snapshot });
          asked.push(profile);
        });
        if (asked.length) {
          open.push({ item: item, id: id, asked: asked });
        } else if (pickedForOthers.has(item.gid)) {
          log("Asked nobody about " + item.prettyPrint.trim() + ", no pickit line matches anymore");
        }
      });
    }

    if (open.length) {
      Misc.poll(function () {
        return open.every(function (offer) {
          return offer.asked.every(profile => answers.has(offer.id + ":" + profile));
        });
      }, ANSWER_TIMEOUT, 25);
    }

    /** @type {{ item: ItemUnit, answers: SharingMessage[] }[]} */
    const takers = [];
    open.forEach(function (offer) {
      const replies = judgeAnswers(toFind(offer.item), offer.asked, function (profile) {
        return answers.get(offer.id + ":" + profile);
      });
      replies.length && takers.push({ item: offer.item, answers: replies });
    });
    answers.clear();

    /** @type {Set<string>} */
    const served = new Set();
    takers
      .sort(function (a, b) {
        return compareAnswers(a.answers[0], b.answers[0]);
      })
      .forEach(function (taker) {
        if (config.mode === "on" && !canReserve(isRune(taker.item))) return;
        // the next one gets it if the first already got something for the same slot
        const answer = taker.answers.find(el => !served.has(el.from + ":" + el.slot));
        if (!answer) return;
        served.add(answer.from + ":" + answer.slot);
        reserve(taker.item, answer);
      });

    lastChance && pickedForOthers.clear();
    publish();
  };

  // ############################################## //
  /* ##### Asking before we pick something up ##### */
  // ############################################## //

  /**
   * @param {ItemUnit} item
   * @returns {boolean} Nothing to identify, so the others can judge it while it is still on the ground
   */
  const isPlain = function (item) {
    return item.identified && !isRune(item)
      && [sdk.items.quality.Normal, sdk.items.quality.Superior].includes(item.quality);
  };

  /**
   * Doesn't wait for the answers, onCopyData collects them while we play on
   * @param {ItemUnit} item
   */
  const askFromGround = function (item) {
    if (offered.has(item.gid) || groundMatches.has(item.gid)) return;
    // not remembered, there may be room later
    if (!canReserve(false, true) || !Storage.Inventory.CanFit(item)) return;
    /** @type {Map<string, string>} */
    const asked = new Map();
    if (isShareable(item) && !isKeptOtherwise(item)) {
      peers.forEach(function (peer, profile) {
        if (declined.has([profile, item.classid, item.quality].join(":"))) return;
        const line = getWantedLine(item, peer);
        line && asked.set(profile, line);
      });
    }
    if (!asked.size) {
      groundMatches.set(item.gid, null);
      return;
    }

    const snapshot = require("../Modules/MockItem").snapshot(item);
    // some of the receiver's checks only rate items in the inventory or stash
    snapshot.props.mode = sdk.items.mode.inStorage;
    snapshot.props.location = sdk.storage.Inventory;
    const id = offerId += 1;
    groundOffers.set(item.gid, {
      id: id, find: toFind(item), asked: asked, answers: new Map(), tick: getTickCount(),
      area: me.area, x: item.x, y: item.y, open: true, taker: null, tried: false,
    });
    asked.forEach(function (line, profile) {
      send(profile, { type: "offer", id: id, item: snapshot });
    });
  };

  /**
   * Decide about the items on the ground whose answers are there, forget those we left behind
   */
  const settleGroundOffers = function () {
    groundOffers.forEach(function (offer) {
      if (offer.open) {
        const replies = Array.from(offer.answers.values());
        const elapsed = getTickCount() - offer.tick;
        if (replies.length < offer.asked.size && elapsed < GROUND_ANSWER_TIMEOUT
          && !(elapsed > ANSWER_TIMEOUT && replies.some(answer => answer.value !== "no"))) {
          return;
        }
        offer.open = false;
        offer.taker = judgeAnswers(offer.find, Array.from(offer.asked.keys()), function (profile) {
          return offer.answers.get(profile);
        })[0] || null;
      }
      // a town visit leads back to it
      if (offer.taker && me.area !== offer.area && !me.inTown) {
        log("Left " + offer.find.name + " behind, " + offer.taker.from + " wanted it");
        offer.taker = null;
      }
    });
  };

  /**
   * @param {string} profile
   * @returns {boolean} Has it reached the difficulty of our game, so that it can join us?
   */
  const canJoinUs = function (profile) {
    const peer = peers.get(profile);
    return !!peer && peer.data.difficulty >= me.diff;
  };

  /**
   * Runes go to whoever can join our game, the first one to answer wins.
   * For everything else: final build items first, then the bigger gain.
   * @param {SharingMessage} a
   * @param {SharingMessage} b
   * @returns {number}
   */
  const compareAnswers = function (a, b) {
    const [aRune, bRune] = [a.slot.startsWith("rune"), b.slot.startsWith("rune")];
    if (aRune !== bRune) return aRune ? -1 : 1;
    if (aRune) {
      const [aJoins, bJoins] = [canJoinUs(a.from), canJoinUs(b.from)];
      if (aJoins !== bJoins) return aJoins ? -1 : 1;
      return a.order - b.order;
    }
    if (a.value !== b.value) return a.value === "final" ? -1 : 1;
    return b.gain - a.gain;
  };

  /**
   * Find the reserved items again after joining a game
   * @param {SharingFile | null} file
   */
  const restoreReservations = function (file) {
    reserved.clear();
    reservations = [];
    if (!file || file.char !== me.name || !Array.isArray(file.reservations)) return;
    let wanted = file.reservations;
    const owned = me.getItemsEx()
      .filter(item => item.isInStorage)
      .map(function (item) {
        const info = { id: "", position: "", description: "" };
        // @ts-ignore - only the describing part
        describe(info, item);
        return { gid: item.gid, info: info };
      });

    ["position", "description"].forEach(function (property) {
      wanted = wanted.filter(function (entry) {
        const index = owned.findIndex(function (el) {
          return el.info.id === entry.id && el.info[property] === entry[property];
        });
        if (index === -1) return true;
        reserved.set(owned.splice(index, 1)[0].gid, entry);
        reservations.push(entry);
        return false;
      });
    });
  };

  /** @param {number} gid */
  const removeReservation = function (gid) {
    const entry = reserved.get(gid);
    reserved.delete(gid);
    reservations = reservations.filter(el => el !== entry);
  };

  /**
   * Drop reservations that were never collected, or whose character is gone
   */
  const expireReservations = function () {
    Array.from(reserved.keys()).forEach(function (gid) {
      const entry = reserved.get(gid);
      const peer = peers.get(entry.to);
      entry.games += 1;
      if (entry.games > config.expireGames || !peer || peer.data.char !== entry.toChar) {
        log("No longer keeping " + getName(entry) + " for " + entry.to);
        removeReservation(gid);
      }
    });
  };

  /**
   * Stop keeping runes that we need ourselves by now, or that the other one doesn't want anymore
   */
  const releaseRunes = function () {
    Array.from(reserved.keys()).forEach(function (gid) {
      const item = me.getItem(-1, -1, gid);
      if (!item || !isRune(item)) return;
      const entry = reserved.get(gid);
      const peer = peers.get(entry.to);
      const line = getRuneLine(item.classid);
      let reason = "";

      // asked again for every rune: one that was released counts as ours
      if (started ? getMissingRunes().has(item.classid) : guestWants.includes(line)) {
        reason = "we need it ourselves";
        guestWants = guestWants.filter(want => want !== line);
      } else if (peer && !peer.data.wants.includes(line)) {
        reason = "it isn't on its wish list anymore";
      }
      if (!reason) return;
      log("No longer keeping " + getName(entry) + " for " + entry.to + ", " + reason);
      removeReservation(gid);
    });
  };

  // #################### //
  /* ##### Handover ##### */
  // #################### //

  /**
   * @param {function(): any} check
   * @param {number} timeout
   * @param {string} char - stop waiting when this character leaves
   * @returns {boolean}
   */
  const waitFor = function (check, timeout, char) {
    const tick = getTickCount();
    while (getTickCount() - tick < timeout) {
      if (check()) return true;
      if (!Misc.findPlayer(char)) return false;
      delay(200);
    }
    return false;
  };

  /**
   * @param {number} gid
   * @returns {ItemUnit | false}
   */
  const findOnGround = function (gid) {
    const item = Game.getItem(-1, -1, gid);
    return !!item && item.onGroundOrDropping && item;
  };

  /**
   * @param {number} gid
   * @returns {boolean} true if we have it now
   */
  const pickUp = function (gid) {
    const item = Misc.poll(() => findOnGround(gid), 3000, 100);
    if (item && (Storage.Inventory.CanFit(item) || (me.sortInventory(), Storage.Inventory.CanFit(item)))) {
      Pickit.pickItem(item, Pickit.Result.WANTED, "Sharing is Caring");
    }
    return !!me.getItem(-1, -1, gid);
  };

  /**
   * Both sides run this at the act 1 stash: drop what the other one gets, then pick up what is ours
   * @param {string} char
   * @param {number} timeout - how long to wait for the other one to come to the stash
   * @param {(rest: number) => void} [onWait] - gets the time that is left, in ms
   * @returns {string} why it didn't work, "" if it did
   */
  const exchange = function (char, timeout, onWait) {
    const partner = session.partner;
    const start = getTickCount();
    let lastCall = 0;

    const met = waitFor(function () {
      onWait && onWait(Math.max(timeout - (getTickCount() - start), 0));
      if (getTickCount() - lastCall > 2000 || !lastCall) {
        lastCall = getTickCount();
        send(partner, { type: "here" });
      }
      return session.here;
    }, timeout, char);
    if (!met) return Misc.findPlayer(char) ? "didn't come to the stash" : "left the game";

    // a lot can happen between the last check and the meeting
    loadPeers();
    releaseRunes();

    const given = [];
    Array.from(reserved.keys()).forEach(function (gid) {
      if (!String.isEqual(reserved.get(gid).to, partner)) return;
      const item = me.getItem(-1, -1, gid);
      if (!item) return;
      dropped.add(gid);
      item.drop() ? given.push(gid) : dropped.delete(gid);
    });
    me.cancelUIFlags();
    send(partner, { type: "drop", gids: given });

    if (waitFor(() => session.drop, Time.seconds(30), char)) {
      const received = session.drop.gids.filter(pickUp);
      send(partner, { type: "picked", gids: received });
      received.forEach(function (gid) {
        const got = "Got " + me.getItem(-1, -1, gid).prettyPrint.trim() + " from ";
        announce(got + partner, got + char + " in " + me.gamename);
      });
    }

    if (given.length) {
      waitFor(() => session.picked, Time.seconds(45), char);
      given.forEach(function (gid) {
        dropped.delete(gid);
        const name = getName(reserved.get(gid));
        // the message can get lost, so what counts is whether the item is still there
        if (findOnGround(gid)) {
          log(partner + " left " + name + (pickUp(gid) ? ", took it back" : ", failed to take it back"));
          return;
        }
        // only the receiver reports it
        removeReservation(gid);
      });
    }

    return session.drop ? "" : "didn't drop anything";
  };

  /**
   * As a guest: show what the handover is about
   * @param {string} partner
   * @param {string} place - character and game for the console
   */
  const announceVisit = function (partner, place) {
    const peer = peers.get(partner);
    const give = reservations.filter(entry => String.isEqual(entry.to, partner));
    const get = peer ? peer.data.reservations.filter(function (entry) {
      return String.isEqual(entry.to, me.profile) && entry.toChar === me.name;
    }) : [];
    const items = ", to give: " + (give.map(getName).join(", ") || "nothing")
      + ", to get: " + (get.map(getName).join(", ") || "nothing");
    announce("Joined " + partner + items, "Joined " + place + items);
  };

  /**
   * We are in town: serve the profile that joined us, if there is one
   */
  const serveGuest = function () {
    if (!guest) return;
    const peer = peers.get(guest.profile);

    if (!peer || !Misc.findPlayer(peer.data.char)) {
      // still loading or already gone again
      if (!peer || getTickCount() - guest.tick > Time.minutes(1)) {
        guest = null;
        session = null;
      }
      return;
    }

    const act = me.act;
    try {
      if (Town.goToTown(1) && Town.move("stash")) {
        exchange(peer.data.char, HOST_TIMEOUT);
      }
    } finally {
      guest = null;
      session = null;
      dropped.clear();
      me.act !== act && Town.goToTown(act);
    }
  };

  /**
   * Our guest waits at the stash: interrupt the run the way SoloPlay does for potions. Town.doChores then serves it.
   * The guest calls every 2 seconds, so it works out later if we can't leave right now, e.g. in a boss fight.
   */
  const hurryToGuest = function () {
    if (!guest || me.inTown || busy || SoloEvents.townChicken.running || !me.canTpToTown()) return;
    log(guest.profile + " waits at the stash, going to town", "hurry" + guest.tick);
    me.emit("townChicken", "townCheck");
  };

  /**
   * Another profile is between two games and wants to join us
   * @param {SharingMessage} message
   */
  const answerVisit = function (message) {
    if (!isSharing()) return;
    /** @type {string} */
    let refusal = "";
    if (!me.gameReady || !me.gamename) {
      refusal = "we are not in a game";
    } else if (me.diff > message.difficulty) {
      refusal = "it hasn't reached our difficulty";
    } else if (guest && guest.profile !== message.from && getTickCount() - guest.tick < GUEST_TIMEOUT) {
      refusal = guest.profile + " is already visiting";
    }
    log(message.from + " asks to visit us: " + (refusal ? "refused, " + refusal : "invited to " + me.gamename));
    if (refusal) return;
    guest = { profile: message.from, tick: getTickCount() };
    session = { partner: message.from, here: false, drop: null, picked: null };
    send(message.from, { type: "host", game: me.gamename, password: me.gamepassword });
  };

  /**
   * @param {number} mode
   * @param {string} text
   */
  const onCopyData = function (mode, text) {
    if (mode !== MODE) return;
    /** @type {SharingMessage} */
    let message;
    try {
      message = JSON.parse(text);
    } catch (e) {
      return;
    }

    switch (message.type) {
    case "offer":
      if (started) {
        offers.push(message);
        // Not a background process: those don't run while another one is busy, e.g. TownChicken for a whole town visit
        getWorker().push(answerOffers);
      }

      break;
    case "answer": {
      const groundOffer = Array.from(groundOffers.values()).find(offer => offer.id === message.id);
      if (groundOffer) {
        groundOffer.answers.set(message.from, message);
      } else {
        message.order = answers.size;
        answers.set(message.id + ":" + message.from, message);
      }

      break;
    }
    case "visit":
      answerVisit(message);

      break;
    case "host":
      invitation = message;

      break;
    case "here":
      if (session && session.partner === message.from) {
        session.here = true;
        hurryToGuest();
      }

      break;
    case "drop":
      session && session.partner === message.from && (session.drop = message);

      break;
    case "picked":
      session && session.partner === message.from && (session.picked = message);

      break;
    }
  };

  /**
   * Misc.poll for out of game, the core libs aren't loaded there
   * @param {() => boolean} check
   * @param {number} timeout
   * @returns {boolean}
   */
  const waitOutOfGame = function (check, timeout) {
    const tick = getTickCount();
    while (getTickCount() - tick < timeout) {
      if (check()) return true;
      delay(50);
    }
    return false;
  };

  /**
   * The same delays D2BotFollow.dbj has before it joins its leader. They come before we ask for the invitation,
   * because the host only waits a minute for us.
   */
  const waitBeforeJoin = function () {
    if (Starter.inGame || lastVisitTick) {
      Starter.Config.JoinGameDelay > 0
        && ControlAction.timeoutDelay("Join Game Delay", Time.seconds(Starter.Config.JoinGameDelay));
    }
    // Don't join immediately after the previous game to avoid FTJ. After our own game openJoinGameWindow does that.
    const rest = lastVisitTick + Time.seconds(5) - getTickCount();
    if (!Starter.inGame && lastVisitTick && rest > 0) {
      ControlAction.timeoutDelay("Game Delay", rest);
    }
    // @ts-ignore - optional, set per profile in AdvancedConfig.js
    const joinDelay = Starter.Config.JoinDelay;
    if (typeof joinDelay === "number") {
      ControlAction.timeoutDelay("Custom Join Delay", Time.seconds(joinDelay));
    }
  };

  /** @returns {string[]} Out of game: profiles we have something for, or that have something for us */
  const getPartners = function () {
    const mine = readFile(filePath(me.profile));
    if (!mine) return [];
    const partners = mine.reservations.map(entry => entry.to);
    (dopen("logs/").getFiles() || []).forEach(function (name) {
      if (!name.startsWith(FILE_PREFIX) || !name.endsWith(".json")) return;
      const data = readFile("logs/" + name);
      if (!data || !data.profile || data.realm !== mine.realm) return;
      data.reservations.some(function (entry) {
        return String.isEqual(entry.to, me.profile) && entry.toChar === mine.char;
      }) && partners.push(data.profile);
    });
    return partners.filter(function (profile, index) {
      return partners.indexOf(profile) === index && isMember(profile) && !visited.has(profile);
    });
  };

  return {
    /** @returns {boolean} true if we spent time in another profile's game */
    outOfGameCheck: function () {
      if (!isEnabled() || config.mode !== "on" || Profile().type !== sdk.game.profiletype.Battlenet) return false;
      const partners = getPartners();
      log("Between two games, profiles to visit: " + (partners.join(", ") || "none"));

      try {
        partners.length && waitBeforeJoin();
        addEventListener("copydata", onCopyData);

        for (let i = 0; i < partners.length; i += 1) {
          const partner = partners[i];
          const mine = readFile(filePath(me.profile));
          visited.add(partner);
          invitation = null;
          if (!mine) continue;
          send(partner, { type: "visit", difficulty: mine.difficulty });
          if (!waitOutOfGame(() => !!invitation && invitation.from === partner, VISIT_TIMEOUT)) {
            log("Asked " + partner + " for a visit: no invitation");
            continue;
          }

          const host = readFile(filePath(partner));
          const place = (host ? host.char : partner) + " in " + invitation.game;
          announce("Visiting " + partner + " in " + invitation.game, "visiting " + place);
          D2Bot.updateStatus("Sharing is Caring: joining " + place);
          mine.visit = { partner: partner, game: invitation.game, time: Date.now() };
          FileAction.write(filePath(me.profile), JSON.stringify(mine));
          Starter.LocationEvents.openJoinGameWindow();
          delay(1000);
          me.blockMouse = true;
          try {
            joinGame(invitation.game, invitation.password);
          } catch (e) {
            console.error(e);
          } finally {
            me.blockMouse = false;
          }

          if (!waitOutOfGame(() => me.ingame && me.gameReady, Time.seconds(15)) && !me.ingame) {
            announce("Visit to " + partner + " aborted: failed to join " + invitation.game,
              "Visit to " + place + " aborted: failed to join");
          }
          while (me.ingame) {
            delay(1000);
          }
          lastVisitTick = getTickCount();

          return true;
        }
      } catch (e) {
        // the caller only writes errors to the console
        announce("Visit failed: " + e);
        console.error(e);
      } finally {
        removeEventListener("copydata", onCopyData);
      }

      visited.clear();
      return false;
    },

    /** @returns {boolean} true if this was a visit in another profile's game */
    inGameCheck: function () {
      if (!isEnabled() || config.mode !== "on" || !me.realm) return false;
      const mine = readFile(filePath(me.profile));
      const visit = mine && mine.visit;
      if (!visit || !String.isEqual(visit.game, me.gamename)) return false;
      if (Date.now() - visit.time > Time.minutes(10)) return false;

      let place = visit.partner + " in " + me.gamename;

      try {
        me.maxgametime = 0;
        session = { partner: visit.partner, here: false, drop: null, picked: null };
        addEventListener("copydata", onCopyData);
        loadPeers();
        restoreReservations(mine);
        guestWants = (mine.wants || []).slice();
        const peer = peers.get(visit.partner);
        const char = peer ? peer.data.char : "";
        char && (place = char + " in " + me.gamename);
        announceVisit(visit.partner, place);
        let shown = -1;
        /** @param {number} rest */
        const showStatus = function (rest) {
          const seconds = Math.ceil(rest / 1000);
          if (seconds === shown) return;
          shown = seconds;
          D2Bot.updateStatus("Sharing is Caring: visiting " + place + " (" + seconds + "s)");
        };
        let problem = "";

        if (!peer || !Misc.poll(() => Misc.findPlayer(char), Time.seconds(10), 500)) {
          problem = "it isn't in the game";
        } else {
          showStatus(GUEST_TIMEOUT);
          problem = Town.goToTown(1) && Town.move("stash")
            ? exchange(char, GUEST_TIMEOUT, showStatus)
            : "we didn't get to the stash";
        }
        problem && announce("Visit to " + visit.partner + " aborted: " + problem,
          "Visit to " + place + " aborted: " + problem);
      } catch (e) {
        logError("Visit failed", e);
        announce("Visit to " + visit.partner + " aborted: " + e, "Visit to " + place + " aborted: " + e);
      } finally {
        removeEventListener("copydata", onCopyData);
        // the next normal game publishes the rest again
        mine.visit = null;
        mine.reservations = reservations;
        FileAction.write(filePath(me.profile), JSON.stringify(mine));
        delay(1000);
        quit();
      }

      return true;
    },

    /**
     * Called once per normal game by the main thread, after all pickit lines are loaded
     */
    start: function () {
      if (started || !isEnabled() || !me.realm) return;
      let ownLines = 0;

      try {
        loadPeers();
        restoreReservations(readFile(filePath(me.profile)));
        expireReservations();
        releaseRunes();
        // what we already have was offered when it was found, from now on SoloPlay decides about it
        me.getItemsEx().forEach(function (item) {
          item.isInStorage && offered.add(item.gid);
        });
        ownLines = publish();
      } catch (e) {
        logError("Failed to start", e);
        D2Bot.printToConsole("Sharing is Caring: failed to start, it is off for this game", sdk.colors.D2Bot.Red);
        return;
      }

      started = true;
      // it replaces delay(), so it has to be there before the first offer comes in
      getWorker();
      addEventListener("copydata", onCopyData);
      const lists = Array.from(peers.keys()).map(function (profile) {
        const peer = peers.get(profile);
        return profile + " (" + peer.rules.length + " of " + peer.data.wants.length + " pickit lines loaded)";
      });
      const upgrades = config.upgrades.enabled ? "from level " + config.upgrades.minLevel : "off";
      log("Started, mode " + config.mode + ", upgrades and bases " + upgrades + " (we are level " + me.charlvl + ")");
      ownLines >= 0 && log("Wrote our wish list: " + ownLines + " pickit lines");
      log("Wish lists found: " + (lists.join(", ") || "none"));
    },

    /**
     * Start of every town visit
     */
    townVisit: function () {
      if (!started || busy) return;
      busy = true;

      try {
        settleGroundOffers();
        loadPeers();
        releaseRunes();
        offerItems(false);

        const info = AutoMule.getInfo();
        if (info && info.muleInfo && Storage.Stash.UsedSpacePercent() >= info.muleInfo.usedStashTrigger) {
          // don't let what we keep for others be the reason to mule
          SharingIsCaring.release();
        }

        isSharing() && serveGuest();
        publish();
      } catch (e) {
        logError("Town visit failed", e);
      } finally {
        busy = false;
      }
    },

    /**
     * Right before items are sold
     */
    beforeSelling: function () {
      if (!started || busy) return;

      try {
        offerItems(true);
      } catch (e) {
        logError("Offering before selling failed", e);
      }
    },

    /**
     * We or our merc put on something better and the old item is on the cursor, called before it may be dropped.
     * A "no" to the same kind of item doesn't count here, what was good enough to wear is worth a question.
     * @param {ItemUnit} item
     */
    onReplaced: function (item) {
      if (!isSharing() || item.mode !== sdk.items.mode.onCursor || offered.has(item.gid)) return;

      try {
        if (!isShareable(item) || !canReserve(false, true) || !Storage.Inventory.CanFit(item)) return;
        /** @type {string | null} */
        let line = null;
        peers.forEach(function (peer) {
          line === null && (line = getWantedLine(item, peer));
        });
        if (line === null) return;
        // checkItem wants it from now on, until the others were asked
        pickedForOthers.set(item.gid, false);
        log("Took off " + item.prettyPrint.trim() + ", keeping it until the others were asked, line: " + line);
      } catch (e) {
        logError("Couldn't check a replaced item", e);
      }
    },

    /**
     * @param {ItemUnit} item
     * @returns {boolean} true if we keep it for another profile
     */
    keepItem: function (item) {
      return !!item && reserved.has(item.gid);
    },

    /**
     * Most of these items are sold again after the others said no, so they aren't reported as kept before that
     * @param {string | null} line - the line from Pickit.checkItem
     * @returns {boolean} true if the item was only picked up for others and nobody was asked yet
     */
    isForOthers: function (line) {
      return typeof line === "string" && line.startsWith(FOR_OTHERS);
    },

    /**
     * The runes our planned runewords take, even if we have no base for them yet. Works without sharing too.
     * @returns {Set<number>} gids
     */
    getNeededRunes: function () {
      return me.classic || !Config.MakeRunewords ? new Set() : sortRunes().needed;
    },

    /**
     * Give up reservations because we need the space: upgrades first, final items only if there is nothing else left
     * @returns {boolean} true if there were any
     */
    release: function () {
      if (!reserved.size) return false;
      const gids = Array.from(reserved.keys());
      const upgrades = gids.filter(gid => reserved.get(gid).value === "upgrade");
      const given = upgrades.length ? upgrades : gids;
      const names = given.map(function (gid) {
        const entry = reserved.get(gid);
        return getName(entry) + " for " + entry.to;
      });
      given.forEach(removeReservation);
      log("Out of space, no longer keeping " + names.join(", "));
      publish();
      return true;
    },

    /**
     * Last step of Pickit.checkItem
     * @param {ItemUnit} item
     * @param {{ result: PickitResult, line: string }} own - what our own rules say
     * @returns {{ result: PickitResult, line: string }}
     */
    checkItem: function (item, own) {
      if (!started && !dropped.size) return own;
      if (dropped.has(item.gid)) return { result: Pickit.Result.UNWANTED, line: null };
      if (own.result !== Pickit.Result.UNWANTED && own.result !== Pickit.Result.TRASH) return own;

      if (!item.onGroundOrDropping) {
        if (!pickedForOthers.has(item.gid)) return own;
        // identify it, then keep it until the others were asked
        return { result: item.identified ? Pickit.Result.WANTED : Pickit.Result.UNID, line: FOR_OTHERS + "not offered yet" };
      }

      if (config.mode === "on" && isPlain(item)) {
        // sold for gold anyway, so it is offered in town
        if (own.result === Pickit.Result.TRASH) return own;
        const offer = groundOffers.get(item.gid);
        if (!offer) {
          askFromGround(item);
          return own;
        }
        settleGroundOffers();
        return offer.taker && canReserve(false, true) && Storage.Inventory.CanFit(item)
          ? { result: Pickit.Result.WANTED, line: FOR_OTHERS + "for " + offer.taker.from }
          : own;
      }

      if (!groundMatches.has(item.gid)) {
        groundMatches.set(item.gid, findGroundMatch(item));
      }
      const match = groundMatches.get(item.gid);
      if (!match) return own;

      if (config.mode !== "on") {
        log("Would pick up " + item.prettyPrint.trim() + " for " + match.peer + ", line: " + match.line, "pick" + item.gid);
        return own;
      }
      if (!canReserve(isRune(item), true)) return own;
      // only runes are worth a trip to town to make room
      if (!isRune(item) && !Storage.Inventory.CanFit(item)) return own;

      return {
        result: item.identified ? Pickit.Result.WANTED : Pickit.Result.UNID,
        line: FOR_OTHERS + "for " + match.peer
      };
    },

    /**
     * Start of Pickit.pickItems: go back for items that somebody wanted after we had moved on
     */
    collect: function () {
      if (!groundOffers.size || collecting || me.inTown) return;
      collecting = true;

      try {
        settleGroundOffers();
        const [x, y] = [me.x, me.y];
        let moved = false;
        groundOffers.forEach(function (offer, gid) {
          if (!offer.taker || offer.tried || me.inDanger() || me.checkForMobs({ range: 10 })) return;
          const item = findOnGround(gid);
          // the pickit reaches it from here
          if (item && item.distance <= Config.PickRange
            && (Pather.useTeleport() || !checkCollision(me, item, sdk.collision.BlockWall))) {
            return;
          }
          offer.tried = true;
          moved = true;
          Pather.moveTo(offer.x, offer.y) && Pickit.pickItems(5);
          if (offer.taker) {
            log("Went back for " + offer.find.name + " but didn't get it, " + offer.taker.from + " wanted it");
            offer.taker = null;
          }
        });
        moved && !me.inTown && Pather.moveTo(x, y);
      } catch (e) {
        logError("Going back for an item failed", e);
      } finally {
        collecting = false;
      }
    },

    /**
     * An item was picked up, called by Pickit.pickItem
     * @param {number} gid
     */
    onPicked: function (gid) {
      const offer = groundOffers.get(gid);
      if (offer) {
        const taker = offer.taker;
        const found = me.getItem(-1, -1, gid);
        groundOffers.delete(gid);
        offer.taker = null;
        if (!taker || !found || !peers.has(taker.from)) return;
        // our own need comes first, some of our checks only work now that we have it
        if (isKeptOtherwise(found) || (isEmptyBase(found) && isOwnBase(found))) return;
        offered.add(gid);
        log("Picked up " + offer.find.name + " for " + taker.from + ", line: " + offer.asked.get(taker.from));
        reserve(found, taker);
        publish();
        return;
      }

      const match = groundMatches.get(gid);
      if (!isSharing() || !match) return;
      const item = me.getItem(-1, -1, gid);
      if (!item) return;
      pickedForOthers.set(gid, isRune(item));
      log("Picked up " + item.prettyPrint.trim() + " for " + match.peer + ", line: " + match.line, "picked" + gid);
    },

    /**
     * Compare the score of our own items with that of their copies, which is what other profiles judge by.
     * Run it from the console or developer mode: SharingIsCaring.selfTest()
     * @returns {boolean}
     */
    selfTest: function () {
      const MockItem = require("../Modules/MockItem");
      let failed = 0;
      const items = me.getItemsEx().filter(item => item.identified && item.getItemType());
      items.forEach(function (item) {
        const copy = toItem(JSON.parse(JSON.stringify(MockItem.snapshot(item))));
        [NTIP.GetTier, NTIP.GetMercTier, NTIP.GetSecondaryTier, Item.canEquip].forEach(function (score) {
          const real = score.call(Item, item);
          const mocked = score.call(Item, copy);
          if (real === mocked) return;
          failed += 1;
          log("Self test: " + item.prettyPrint.trim() + " scores " + real + ", its copy " + mocked);
        });
      });
      log("Self test: " + items.length + " items, " + failed + " differences");
      return failed === 0;
    },
  };
})();
