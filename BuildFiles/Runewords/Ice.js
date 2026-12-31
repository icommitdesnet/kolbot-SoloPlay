(function () {
  const IceRunes = [
    "[name] == AmnRune # # [maxquantity] == 1",
    "[name] == ShaelRune # # [maxquantity] == 1",
    "[name] == JahRune",
    "[name] == LoRune",
  ];
  NTIP.buildList(IceRunes);

  /** @type {GetOwnedSettings} */
  const wanted = {
    itemType: sdk.items.type.AmazonBow,
    mode: sdk.items.mode.inStorage,
    sockets: 4,
    ethereal: false,
    /** @param {ItemUnit} item */
    cb: function (item) {
      return item.isBaseType;
    }
  };

  // Cube to Lo and Keep cubing to Jah rune
  const needJah = function () {
    return !me.getItem(sdk.items.runes.Jah);
  };
  if (me.getOwned({ classid: sdk.items.runes.Lo }).length > 1
    && me.checkItem({ name: sdk.locale.items.ChainsofHonor }).have) {
    if (!me.getItem(sdk.items.runes.Jah)) {
      Config.Recipes.push([Recipe.Rune, "Ist Rune", { condition: needJah }]);
      Config.Recipes.push([Recipe.Rune, "Gul Rune", { condition: needJah }]);
      Config.Recipes.push([Recipe.Rune, "Vex Rune", { condition: needJah }]);
      Config.Recipes.push([Recipe.Rune, "Ohm Rune", { condition: needJah }]);
      Config.Recipes.push([Recipe.Rune, "Lo Rune", { condition: needJah }]);
    }
    Config.Recipes.push([Recipe.Rune, "Ber Rune", { condition: needJah }]);
  }
  // Cube to Jah rune
  if (!me.getItem(sdk.items.runes.Jah) && me.checkItem({ name: sdk.locale.items.ChainsofHonor }).have) {
    Config.Recipes.push([Recipe.Rune, "Sur Rune", { condition: needJah }]);
    Config.Recipes.push([Recipe.Rune, "Ber Rune", { condition: needJah }]);
    Config.Recipes.push([Recipe.Rune, "Jah Rune", { condition: needJah }]);
  }

  if (me.amazon) {
    NTIP.addLine("([name] == matriarchalbow || [name] == grandmatronbow) && [quality] == superior # [bowandcrossbowskilltab] == 3 && [enhanceddamage] >= 10 && [sockets] == 4 # [maxquantity] == 1");

    Config.Runewords.push([Runeword.Ice, "matriarchalbow"]);
    Config.Runewords.push([Runeword.Ice, "grandmatronbow"]);

    Config.Recipes.push([Recipe.Socket.Bow, "matriarchalbow"]);
    Config.Recipes.push([Recipe.Socket.Bow, "grandmatronbow"]);

    if (!me.getOwned(wanted).length
      && me.getItem(sdk.items.runes.Lo)
      && me.getItem(sdk.items.runes.Jah)) {
      NTIP.addLine("([name] == matriarchalbow || [name] == grandmatronbow) && [quality] == normal # [sockets] == 0 # [maxquantity] == 1");
    }

    Config.KeepRunewords.push("[type] == amazonbow # [enhanceddamage] >= 140 && [passivecoldpierce] >= 25");

  } else {
    wanted.itemType = sdk.items.type.Crossbow;
    wanted.classid = sdk.items.DemonCrossbow;
    NTIP.addLine("[type] == demoncrossbow && [quality] == superior # [enhanceddamage] >= 10 && [sockets] == 4 # [maxquantity] == 1");

    
    if (!me.getOwned(wanted).length
      && me.getItem(sdk.items.runes.Lo)
      && me.getItem(sdk.items.runes.Jah)) {
      NTIP.addLine("[name] == demoncrossbow && [quality] == normal # [sockets] == 0 # [maxquantity] == 1");
    }

    Config.Runewords.push([Runeword.Ice, "demoncrossbow"]);
    Config.Recipes.push([Recipe.Socket.Crossbow, "demoncrossbow"]);

    Config.KeepRunewords.push("[type] == demoncrossbow # [enhanceddamage] >= 140 && [passivecoldpierce] >= 25");
  }

  // everything it gives in a weapon, including the runes
  require("../../Modules/RunewordPreview").setStats(Runeword.Ice, "Weapon", [
    { stat: sdk.stats.EnhancedDamage, min: 140, max: 210 },
    { stat: sdk.stats.SkillOnAura, skill: sdk.skills.HolyFreeze, min: 18, max: 18 },
    { stat: sdk.stats.PassiveColdMastery, min: 25, max: 30 },
    { stat: sdk.stats.SkillOnHit, skill: sdk.skills.FrostNova, level: 22, min: 25, max: 25 },
    { stat: sdk.stats.SkillOnLevelUp, skill: sdk.skills.Blizzard, level: 40, min: 100, max: 100 },
    { stat: sdk.stats.PassiveColdPierce, min: 20, max: 20 },
    { stat: sdk.stats.PerLevelFindGold, min: 25, max: 25 },
    { stat: sdk.stats.LifeLeech, min: 7, max: 7 },
    { stat: sdk.stats.IAS, min: 20, max: 20 },
    { stat: sdk.stats.IgnoreTargetDefense, min: 1, max: 1 },
    { stat: sdk.stats.DeadlyStrike, min: 20, max: 20 },
  ]);
})();
