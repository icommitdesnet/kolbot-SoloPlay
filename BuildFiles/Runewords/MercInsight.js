(function () {
  let low = [
    sdk.items.Voulge, sdk.items.Scythe, sdk.items.Poleaxe,
    sdk.items.Halberd, sdk.items.WarScythe
  ].map(el => "[name] == " + el).join(" || ");

  let mid = [
    sdk.items.Bill, sdk.items.BattleScythe,
    sdk.items.Partizan, sdk.items.GrimScythe
  ].map(el => "[name] == " + el).join(" || ");

  let high = [
    sdk.items.Thresher, sdk.items.CrypticAxe,
    sdk.items.GreatPoleaxe, sdk.items.GiantThresher
  ].map(el => "[name] == " + el).join(" || ");
  
  const Insight = [
    ("(" + high + ") && [flag] == ethereal && [quality] == normal # [sockets] == 0 # [maxquantity] == 1"),
    ("(" + high + ") && [quality] >= normal && [quality] <= superior && [flag] != runeword # [sockets] == 4 # [maxquantity] == 1"),
    ("(" + mid + ") && [quality] >= normal && [quality] <= superior && [flag] != runeword # [sockets] == 4 # [maxquantity] == 1"),
  ];

  /** @type {GetOwnedSettings} */
  const wanted = {
    itemType: sdk.items.type.Polearm,
    mode: sdk.items.mode.inStorage,
    sockets: 4,
    /** @param {ItemUnit} item */
    cb: function (item) {
      return item.isBaseType;
    }
  };

  const currEquipped = Item.getMercEquipped(sdk.body.RightArm).prefixnum;
  // any base will do for the first Insight, after that only an ethereal one is worth cubing
  const socketRoll = currEquipped === sdk.locale.items.Insight ? Roll.Eth : Roll.All;

  Config.Recipes.push([Recipe.Socket.Weapon, "giantthresher", socketRoll]);
  Config.Recipes.push([Recipe.Socket.Weapon, "greatpoleaxe", socketRoll]);
  Config.Recipes.push([Recipe.Socket.Weapon, "crypticaxe", socketRoll]);
  Config.Recipes.push([Recipe.Socket.Weapon, "thresher", socketRoll]);

  Config.Runewords.push([Runeword.Insight, "giantthresher"]);
  Config.Runewords.push([Runeword.Insight, "greatpoleaxe"]);
  Config.Runewords.push([Runeword.Insight, "crypticaxe"]);
  Config.Runewords.push([Runeword.Insight, "thresher"]);
  Config.Runewords.push([Runeword.Insight, "grimscythe"]);
  Config.Runewords.push([Runeword.Insight, "partizan"]);
  Config.Runewords.push([Runeword.Insight, "battlescythe"]);
  Config.Runewords.push([Runeword.Insight, "bill"]);
  
  if (!me.hell) {
    Insight.push("(" + low + ") && [quality] >= normal && [quality] <= superior && [flag] != runeword # [sockets] == 4 # [maxquantity] == 1");
    Config.Runewords.push([Runeword.Insight, "Warscythe"]);
    Config.Runewords.push([Runeword.Insight, "halberd"]);
    Config.Runewords.push([Runeword.Insight, "poleaxe"]);
    Config.Runewords.push([Runeword.Insight, "scythe"]);
    Config.Runewords.push([Runeword.Insight, "voulge"]);
  }

  // if (currEquipped === sdk.locale.items.Insight) {
  //   if (Storage.Stash.UsedSpacePercent() < 75
  //     || me.haveRunes([sdk.items.runes.Ral, sdk.items.runes.Tir, sdk.items.runes.Tal, sdk.items.runes.Sol])) {
  //     NTIP.buildList(Insight);
  //   }
  // } else {
  // }
  NTIP.buildList(Insight);

  if (!me.hell
    && currEquipped !== sdk.locale.items.Insight
    && !me.getOwned(wanted).length) {
    NTIP.addLine("[name] == voulge && [flag] != ethereal && [quality] == normal && [level] >= 26 && [level] <= 40 # [sockets] == 0 # [maxquantity] == 1");
  }

  Config.KeepRunewords.push("[type] == polearm # [meditationaura] >= 12");

  // everything it gives in a weapon, including the runes
  require("../../Modules/RunewordPreview").setStats(Runeword.Insight, "Weapon", [
    { stat: sdk.stats.EnhancedDamage, min: 200, max: 260 },
    { stat: sdk.stats.ToHitPercent, min: 180, max: 250 },
    { stat: sdk.stats.MagicBonus, min: 23, max: 23 },
    { stat: sdk.stats.OSkill, skill: sdk.skills.CriticalStrike, min: 1, max: 6 },
    { stat: sdk.stats.FCR, min: 35, max: 35 },
    { stat: sdk.stats.SkillOnAura, skill: sdk.skills.Meditation, min: 12, max: 17 },
    { stat: sdk.stats.Strength, min: 5, max: 5 },
    { stat: sdk.stats.Energy, min: 5, max: 5 },
    { stat: sdk.stats.Dexterity, min: 5, max: 5 },
    { stat: sdk.stats.Vitality, min: 5, max: 5 },
    { stat: sdk.stats.FireMinDamage, min: 5, max: 5 },
    { stat: sdk.stats.FireMaxDamage, min: 30, max: 30 },
    { stat: sdk.stats.ManaAfterKill, min: 2, max: 2 },
    { stat: sdk.stats.PoisonMinDamage, min: 154, max: 154 },
    { stat: sdk.stats.PoisonMaxDamage, min: 154, max: 154 },
    { stat: sdk.stats.PoisonLength, min: 125, max: 125 },
    { stat: sdk.stats.MinDamage, min: 9, max: 9 },
  ]);
})();
