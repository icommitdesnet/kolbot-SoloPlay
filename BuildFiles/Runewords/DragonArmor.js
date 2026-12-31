(function () {
  const DragonArmor = [
    "[name] == SurRune",
    "[name] == LoRune",
    "[name] == SolRune # # [maxquantity] == 1",
  ];
  NTIP.buildList(DragonArmor);

  // Cube to Sur rune
  const needSur = function () {
    return !me.getItem(sdk.items.runes.Sur);
  };
  if (!me.getItem(sdk.items.runes.Sur)) {
    Config.Recipes.push([Recipe.Rune, "Sur Rune", { condition: needSur }]);
  }

  // Have Sur and Lo rune before attempting to make runeword
  if (me.getItem(sdk.items.runes.Lo) && me.getItem(sdk.items.runes.Sur)) {
    Config.Runewords.push([Runeword.Dragon, "archonplate", Roll.NonEth]);
  }

  Config.KeepRunewords.push("[type] == armor # [holyfireaura] >= 14");

  // everything it gives in an armor, including the runes
  require("../../Modules/RunewordPreview").setStats(Runeword.Dragon, "Armor", [
    { stat: sdk.stats.Defense, min: 360, max: 360 },
    { stat: sdk.stats.ArmorClassVsMissile, min: 230, max: 230 },
    { stat: sdk.stats.PerLevelStrength, min: 3, max: 3 },
    { stat: sdk.stats.SkillOnHit, skill: sdk.skills.Hydra, level: 15, min: 12, max: 12 },
    { stat: sdk.stats.SkillWhenStruck, skill: sdk.skills.Venom, level: 18, min: 20, max: 20 },
    { stat: sdk.stats.SkillOnAura, skill: sdk.skills.HolyFire, min: 14, max: 14 },
    { stat: sdk.stats.Strength, min: 3, max: 5 },
    { stat: sdk.stats.Energy, min: 3, max: 5 },
    { stat: sdk.stats.Dexterity, min: 3, max: 5 },
    { stat: sdk.stats.Vitality, min: 3, max: 5 },
    { stat: sdk.stats.MaxManaPercent, min: 5, max: 5 },
    { stat: sdk.stats.MaxLightResist, min: 5, max: 5 },
    { stat: sdk.stats.NormalDamageReduction, min: 7, max: 7 },
  ]);
})();
