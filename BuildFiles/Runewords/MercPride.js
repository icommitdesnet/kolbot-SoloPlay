(function () {
  const Pride = [
    "[name] == ChamRune",
    "[name] == SurRune",
    "[name] == IoRune ## [maxquantity] == 1",
    "[name] == LoRune",
    "([name] == thresher || [name] == crypticaxe || [name] == greatpoleaxe || [name] == giantthresher) && [flag] == ethereal && [quality] == normal # [Sockets] == 0 # [maxquantity] == 1",
    "([name] == thresher || [name] == crypticaxe || [name] == greatpoleaxe || [name] == giantthresher) && [quality] >= normal && [quality] <= Superior # [Sockets] == 4 # [maxquantity] == 1",
  ];
  NTIP.buildList(Pride);

  const needSur = function () {
    return !me.getItem(sdk.items.runes.Sur);
  };
  const needLo = function () {
    return !me.getItem(sdk.items.runes.Lo);
  };
  const needSurOrLo = function () {
    return needSur() || needLo();
  };
  // Cube to Sur/Lo rune
  if (needSur() || needLo()) {
    if (me.checkItem({ name: sdk.locale.items.CalltoArms }).have || me.barbarian) {
      Config.Recipes.push([Recipe.Rune, "Ist Rune", { condition: needSurOrLo }]);
      Config.Recipes.push([Recipe.Rune, "Gul Rune", { condition: needSurOrLo }]);
      Config.Recipes.push([Recipe.Rune, "Vex Rune", { condition: needSurOrLo }]);
      Config.Recipes.push([Recipe.Rune, "Ohm Rune", { condition: needSurOrLo }]);
      Config.Recipes.push([Recipe.Rune, "Lo Rune", { condition: needSurOrLo }]);
    }
    
    Config.Recipes.push([Recipe.Rune, "Sur Rune", { condition: needSur }]);
  }

  Config.Recipes.push([Recipe.Socket.Weapon, "giantthresher", Roll.Eth]);
  Config.Recipes.push([Recipe.Socket.Weapon, "greatpoleaxe", Roll.Eth]);
  Config.Recipes.push([Recipe.Socket.Weapon, "crypticaxe", Roll.Eth]);
  Config.Recipes.push([Recipe.Socket.Weapon, "thresher", Roll.Eth]);

  Config.Runewords.push([Runeword.Pride, "giantthresher"]);
  Config.Runewords.push([Runeword.Pride, "greatpoleaxe"]);
  Config.Runewords.push([Runeword.Pride, "crypticaxe"]);
  Config.Runewords.push([Runeword.Pride, "thresher"]);

  Config.KeepRunewords.push("[type] == polearm # [concentrationaura] >= 16");

  // everything it gives in a weapon, including the runes
  require("../../Modules/RunewordPreview").setStats(Runeword.Pride, "Weapon", [
    { stat: sdk.stats.PerLevelDamageDemon, min: 8, max: 8 },
    { stat: sdk.stats.LightMinDamage, min: 50, max: 50 },
    { stat: sdk.stats.LightMaxDamage, min: 280, max: 280 },
    { stat: sdk.stats.ToHitPercent, min: 260, max: 300 },
    { stat: sdk.stats.SkillOnAura, skill: sdk.skills.Concentration, min: 16, max: 20 },
    { stat: sdk.stats.SkillWhenStruck, skill: sdk.skills.FireWall, level: 17, min: 25, max: 25 },
    { stat: sdk.stats.HpRegen, min: 8, max: 8 },
    { stat: sdk.stats.PerLevelFindGold, min: 15, max: 15 },
    { stat: sdk.stats.Freeze, min: 3, max: 3 },
    { stat: sdk.stats.Stupidity, min: 1, max: 1 },
    { stat: sdk.stats.Vitality, min: 10, max: 10 },
    { stat: sdk.stats.DeadlyStrike, min: 20, max: 20 },
  ]);
})();
