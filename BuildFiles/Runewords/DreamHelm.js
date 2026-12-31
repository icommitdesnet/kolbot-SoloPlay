(function () {
  const DreamHelm = [
    "[name] == IoRune # # [maxquantity] == 1",
    "[name] == JahRune",
    "[name] == PulRune",
    "[name] == bonevisage && [flag] != ethereal && [quality] == superior # [enhanceddefense] >= 15 && [sockets] == 3 # [maxquantity] == 1",
  ];
  NTIP.buildList(DreamHelm);

  Config.Runewords.push([Runeword.Dream, "bonevisage", Roll.NonEth, 100]);
  Config.KeepRunewords.push("[type] == helm # [holyshockaura] >= 15");

  // everything it gives in a helmet, including the runes
  require("../../Modules/RunewordPreview").setStats(Runeword.Dream, "Helmet", [
    { stat: sdk.stats.Defense, min: 150, max: 220 },
    { stat: sdk.stats.SkillWhenStruck, skill: sdk.skills.Confuse, level: 15, min: 10, max: 10 },
    { stat: sdk.stats.PerLevelMana, min: 5 * 256, max: 5 * 256 },
    { stat: sdk.stats.FireResist, min: 5, max: 20 },
    { stat: sdk.stats.LightResist, min: 5, max: 20 },
    { stat: sdk.stats.ColdResist, min: 5, max: 20 },
    { stat: sdk.stats.PoisonResist, min: 5, max: 20 },
    { stat: sdk.stats.FHR, min: 20, max: 30 },
    { stat: sdk.stats.SkillOnAura, skill: sdk.skills.HolyShock, min: 15, max: 15 },
    { stat: sdk.stats.MagicBonus, min: 12, max: 25 },
    { stat: sdk.stats.Vitality, min: 10, max: 10 },
    { stat: sdk.stats.MaxHpPercent, min: 5, max: 5 },
    { stat: sdk.stats.ArmorPercent, min: 30, max: 30 },
  ]);
})();
