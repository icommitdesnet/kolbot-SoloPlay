/**
*  @filename    RunewordPreview.js
*  @desc        Tells whether a runeword can be better than what we wear, before we make it
*
*  Every file in BuildFiles/Runewords states what its runeword gives (setStats). Together with the stats of a base that is
*  the finished item, which is then scored with the same pickit lines as any real item. Where a runeword can roll, the
*  best roll counts: if not even that is better, there is no point in collecting or using the base.
*
*/

(function (module, require) {
  const MockItem = require("./MockItem");

  /** @type {Map<string, RunewordStat[]>} runeword name and item type -> its stats */
  const known = new Map();

  /**
   * @param {runeword} runeword
   * @param {string} itemType - as returned by getItemType()
   */
  const getKey = function (runeword, itemType) {
    return runeword.name + ":" + itemType;
  };

  /**
   * @param {runeword} runeword
   * @param {"Weapon" | "Shield" | "Helmet" | "Armor"} itemType - runes give different stats in each of them
   * @param {RunewordStat[]} stats - what the runeword gives including its runes, without the stats of the base
   */
  const setStats = function (runeword, itemType, stats) {
    known.set(getKey(runeword, itemType), stats);
  };

  /**
   * The item we would get with the best rolls
   * @param {ItemUnit} base
   * @param {runeword} runeword
   * @returns {ItemUnit | null} null if we don't know what the runeword gives
   */
  const getBest = function (base, runeword) {
    const runewordStats = known.get(getKey(runeword, base.getItemType()));
    if (!runewordStats) return null;

    const record = MockItem.snapshot(base);
    /** @type {Array<{ stat: number, skill: number, level: number, charges: number, maxcharges: number }>} */
    const skills = [];
    /** @param {number} stat */
    const getValue = function (stat) {
      const entry = record.stats.find(el => el[0] === stat && el[1] === 0);
      return entry ? entry[2] : 0;
    };
    /**
     * @param {number} stat
     * @param {number} subid
     * @param {number} value
     */
    const addValue = function (stat, subid, value) {
      const entry = record.stats.find(el => el[0] === stat && el[1] === subid);
      entry ? (entry[2] += value) : record.stats.push([stat, subid, value]);
    };
    /**
     * Raise defense or damage of the base by the enhanced defense or damage of the runeword
     * @param {number[]} stats
     * @param {number} percent
     */
    const enhance = function (stats, percent) {
      stats.forEach(function (stat) {
        addValue(stat, 0, Math.floor(getValue(stat) * percent / 100));
      });
    };
    const minDamage = [sdk.stats.MinDamage, sdk.stats.SecondaryMinDamage, sdk.stats.ThrowMinDamage];
    const maxDamage = [sdk.stats.MaxDamage, sdk.stats.SecondaryMaxDamage, sdk.stats.ThrowMaxDamage];
    const hasDamage = minDamage.concat(maxDamage).filter(stat => getValue(stat) > 0);

    // the percentages first, they only count for what the base has
    runewordStats.forEach(function (el) {
      el.stat === sdk.stats.ArmorPercent && enhance([sdk.stats.Defense], el.max);
      el.stat === sdk.stats.EnhancedDamage && enhance(hasDamage, el.max);
    });
    runewordStats.forEach(function (el) {
      if (el.stat === sdk.stats.MinDamage || el.stat === sdk.stats.MaxDamage) {
        (el.stat === sdk.stats.MinDamage ? minDamage : maxDamage).forEach(function (stat) {
          hasDamage.includes(stat) && addValue(stat, 0, el.max);
        });
      } else if (el.level) {
        // a chance to cast or charges
        addValue(el.stat, (el.skill << 6) | el.level, el.max);
        skills.push({ stat: el.stat, skill: el.skill, level: el.level, charges: el.max, maxcharges: el.max });
      } else {
        addValue(el.stat, el.skill || el.subid || 0, el.max);
      }
    });

    record.flags |= sdk.items.flags.Runeword;
    record.props.prefixnum = sdk.locale.items[runeword.name];
    record.stats = record.stats.filter(el => el[0] !== sdk.stats.NumSockets);
    record.stats.push([sdk.stats.NumSockets, 0, runeword.sockets]);

    const best = MockItem.fromSnapshot(record);
    const { getStat, getStatEx } = best;
    best.getStat = function (major, minor) {
      const value = getStat.call(best, major, minor);
      if (major !== -2) return value;
      const detailed = Array.isArray(value) ? value : [];
      skills.forEach(function (el) {
        Array.isArray(detailed[el.stat]) ? detailed[el.stat].push(el) : (detailed[el.stat] = [el]);
      });
      return detailed;
    };
    best.getStatEx = function (major, minor) {
      // read from the description on a real runeword, which the preview doesn't have
      if (major === sdk.stats.ArmorPercent || major === sdk.stats.EnhancedDamage) return getValue(major);
      return getStatEx.call(best, major, minor);
    };

    return best;
  };

  /**
   * Can this runeword be better than what we, our weapon switch or our mercenary wear?
   * @param {ItemUnit} base
   * @param {runeword} runeword
   * @returns {boolean} also true if we can't tell
   */
  const canBeBetter = function (base, runeword) {
    const best = getBest(base, runeword);
    if (!best) return true;

    const tier = NTIP.GetTier(best);
    const secondaryTier = NTIP.GetSecondaryTier(best);
    const mercTier = NTIP.GetMercTier(best);
    // no pickit line scores it, so there is nothing to compare
    if (tier <= 0 && secondaryTier <= 0 && mercTier <= 0) return true;

    return (tier > 0 && Item.getBodyLoc(base).some(loc => tier > me.equipped.get(loc).tier))
      || (secondaryTier > 0
        && Item.getSecondaryBodyLoc(base).some(loc => secondaryTier > me.equipped.get(loc).secondaryTier))
      || (mercTier > 0 && Item.getBodyLocMerc(base).some(loc => mercTier > Item.getMercEquipped(loc).tier));
  };

  /**
   * Is there any reason to keep this base? There is none if we only want it for runewords that can't be better than what
   * we wear.
   * @param {ItemUnit} base
   * @param {runeword} [runeword] - only look at this one
   * @returns {boolean}
   */
  const isUsefulBase = function (base, runeword) {
    // Charsi can still make it a rare item
    if (base.sockets === 0 && !me.smith && Config.imbueables
      && Config.imbueables.some(el => el.name === base.classid && el.condition())) {
      return true;
    }

    const runewords = runeword
      ? [runeword]
      : Config.Runewords.filter(entry => Number(entry[1]) === base.classid).map(entry => entry[0]);
    const matching = runewords.filter(el => base.sockets === 0 || base.sockets === el.sockets);

    return !matching.length || matching.some(el => canBeBetter(base, el));
  };

  module.exports = {
    setStats: setStats,
    canBeBetter: canBeBetter,
    isUsefulBase: isUsefulBase,
  };
}).call(null, module, require);
