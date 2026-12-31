(function () {
  const Chaos = [
    "[name] == FalRune # # [maxquantity] == 1",
    "[name] == OhmRune",
    "[name] == UmRune",
    "[name] == suwayyah && [quality] >= normal && [quality] <= superior # ([assassinskills]+[shadowdisciplinesskilltab]+[skillvenom]+[skilldeathsentry]+[skillfade]+[skillshadowmaster]) >= 1 && [sockets] == 3 # [maxquantity] == 1",
    "[name] == suwayyah && [quality] == normal # ([assassinskills]+[shadowdisciplinesskilltab]+[skillvenom]+[skilldeathsentry]+[skillfade]+[skillshadowmaster]) >= 1 && [sockets] == 0 # [maxquantity] == 1",
  ];
  NTIP.buildList(Chaos);

  Config.Runewords.push([Runeword.Chaos, "suwayyah"]);

  Config.KeepRunewords.push("[type] == assassinclaw # [plusskillwhirlwind] == 1");

  // everything it gives in a weapon, including the runes
  require("../../Modules/RunewordPreview").setStats(Runeword.Chaos, "Weapon", [
    { stat: sdk.stats.HealAfterDemonKill, min: 15, max: 15 },
    { stat: sdk.stats.EnhancedDamage, min: 290, max: 340 },
    { stat: sdk.stats.MagicMinDamage, min: 216, max: 216 },
    { stat: sdk.stats.MagicMaxDamage, min: 471, max: 471 },
    { stat: sdk.stats.OSkill, skill: sdk.skills.Whirlwind, min: 1, max: 1 },
    { stat: sdk.stats.IAS, min: 35, max: 35 },
    { stat: sdk.stats.SkillOnHit, skill: sdk.skills.FrozenOrb, level: 11, min: 9, max: 9 },
    { stat: sdk.stats.SkillOnHit, skill: sdk.skills.ChargedBolt, level: 9, min: 11, max: 11 },
    { stat: sdk.stats.Strength, min: 10, max: 10 },
    { stat: sdk.stats.OpenWounds, min: 25, max: 25 },
  ]);
})();
