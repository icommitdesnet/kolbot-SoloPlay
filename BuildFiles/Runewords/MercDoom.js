(function () {
  const Doom = [
    "[name] == HelRune # # [maxquantity] == 1",
    "[name] == OhmRune",
    "[name] == LoRune",
    "[name] == UmRune",
    "[name] == ChamRune",
  ];
  NTIP.buildList(Doom);

  /** @type {GetOwnedSettings} */
  const wanted = {
    itemType: sdk.items.type.Polearm,
    mode: sdk.items.mode.inStorage,
    sockets: 5,
    ethereal: true,
    /** @param {ItemUnit} item */
    cb: function (item) {
      return item.isBaseType;
    }
  };

  // Have Cham, Lo, and Ohm Rune before looking for normal base
  if (me.haveRunes([sdk.items.runes.Cham, sdk.items.runes.Lo, sdk.items.runes.Ohm])) {
    if (!me.getOwned(wanted).length) {
      NTIP.addLine("([name] == thresher || [name] == crypticaxe || [name] == greatpoleaxe || [name] == giantthresher) && [flag] == ethereal && [quality] == normal # [sockets] == 0 # [maxquantity] == 1");
    }
    NTIP.addLine("([name] == thresher || [name] == crypticaxe || [name] == greatpoleaxe || [name] == giantthresher) && [flag] == ethereal && [quality] >= normal && [quality] <= superior # [sockets] == 5 # [maxquantity] == 1");
  } else {
    NTIP.addLine("([name] == thresher || [name] == crypticaxe || [name] == greatpoleaxe || [name] == giantthresher) && [flag] == ethereal && [quality] == superior # [enhanceddamage] >= 10 && [sockets] == 5 # [maxquantity] == 1");
  }
  // Cube to Cham
  const needCham = function () {
    return !me.getItem(sdk.items.runes.Cham);
  };
  if (!me.getItem(sdk.items.runes.Cham)) {
    Config.Recipes.push([Recipe.Rune, "Ist Rune", { condition: needCham }]);
    Config.Recipes.push([Recipe.Rune, "Gul Rune", { condition: needCham }]);
    Config.Recipes.push([Recipe.Rune, "Vex Rune", { condition: needCham }]);
    Config.Recipes.push([Recipe.Rune, "Ohm Rune", { condition: needCham }]);
    Config.Recipes.push([Recipe.Rune, "Lo Rune", { condition: needCham }]);
    if ((me.barbarian && me.haveAll([{ name: sdk.locale.items.Grief }, { name: sdk.locale.items.Fortitude }]))
      || (["Witchyzon", "Wfzon"].includes(SetUp.finalBuild) && me.checkItem({ name: sdk.locale.items.ChainsofHonor }).have)
      || (SetUp.currentBuild === "Faithbowzon")) {
      Config.Recipes.push([Recipe.Rune, "Sur Rune", { condition: needCham }]);
    }
    Config.Recipes.push([Recipe.Rune, "Ber Rune", { condition: needCham }]);
    Config.Recipes.push([Recipe.Rune, "Jah Rune", { condition: needCham }]);
    Config.Recipes.push([Recipe.Rune, "Cham Rune", { condition: needCham }]);
  }
  
  // Cube to Lo
  const needLo = function () {
    return !me.getItem(sdk.items.runes.Lo);
  };
  if (needLo()) {
    if (me.barbarian
      || (SetUp.currentBuild === "Faithbowzon" && me.checkItem({ name: sdk.locale.items.CalltoArms }).have)
      || (["Witchyzon", "Wfzon"].includes(SetUp.finalBuild)
      && me.haveAll([{ name: sdk.locale.items.ChainsofHonor }, { name: sdk.locale.items.CalltoArms }]))) {
      Config.Recipes.push([Recipe.Rune, "Ist Rune", { condition: needLo }]);
      Config.Recipes.push([Recipe.Rune, "Gul Rune", { condition: needLo }]);
      Config.Recipes.push([Recipe.Rune, "Vex Rune", { condition: needLo }]);
      Config.Recipes.push([Recipe.Rune, "Ohm Rune", { condition: needLo }]);
      Config.Recipes.push([Recipe.Rune, "Lo Rune", { condition: needLo }]);
    }
  }
  
  // Cube to Ohm
  const needOhm = function () {
    return !me.getItem(sdk.items.runes.Ohm);
  };
  if (needOhm()) {
    Config.Recipes.push([Recipe.Rune, "Ist Rune", { condition: needOhm }]);
    Config.Recipes.push([Recipe.Rune, "Gul Rune", { condition: needOhm }]);
    Config.Recipes.push([Recipe.Rune, "Vex Rune", { condition: needOhm }]);
    Config.Recipes.push([Recipe.Rune, "Ohm Rune", { condition: needOhm }]);
  }

  Config.Recipes.push([Recipe.Socket.Weapon, "giantthresher", Roll.Eth]);
  Config.Recipes.push([Recipe.Socket.Weapon, "greatpoleaxe", Roll.Eth]);
  Config.Recipes.push([Recipe.Socket.Weapon, "crypticaxe", Roll.Eth]);
  Config.Recipes.push([Recipe.Socket.Weapon, "thresher", Roll.Eth]);

  Config.Runewords.push([Runeword.Doom, "giantthresher", Roll.All, 100]);
  Config.Runewords.push([Runeword.Doom, "greatpoleaxe", Roll.All, 100]);
  Config.Runewords.push([Runeword.Doom, "crypticaxe", Roll.All, 100]);
  Config.Runewords.push([Runeword.Doom, "thresher", Roll.All, 100]);
  Config.KeepRunewords.push("[type] == polearm # [holyfreezeaura] == 12");

  // everything it gives in a weapon, including the runes
  require("../../Modules/RunewordPreview").setStats(Runeword.Doom, "Weapon", [
    { stat: sdk.stats.EnhancedDamage, min: 330, max: 370 },
    { stat: sdk.stats.SkillOnAura, skill: sdk.skills.HolyFreeze, min: 12, max: 12 },
    { stat: sdk.stats.IAS, min: 45, max: 45 },
    { stat: sdk.stats.PreventHeal, min: 1, max: 1 },
    { stat: sdk.stats.PassiveColdPierce, min: 40, max: 60 },
    { stat: sdk.stats.AllSkills, min: 2, max: 2 },
    { stat: sdk.stats.SkillOnHit, skill: sdk.skills.Volcano, level: 18, min: 5, max: 5 },
    { stat: sdk.stats.ReqPercent, min: -20, max: -20 },
    { stat: sdk.stats.OpenWounds, min: 25, max: 25 },
    { stat: sdk.stats.DeadlyStrike, min: 20, max: 20 },
    { stat: sdk.stats.Freeze, min: 3, max: 3 },
  ]);
})();
