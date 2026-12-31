(function () {
  const Fury = [
    "[name] == JahRune",
    "[name] == GulRune",
    "[name] == EthRune ## [maxquantity] == 1",
    "[name] == suwayyah && [quality] >= normal && [quality] <= superior # ([assassinskills]+[shadowdisciplinesskilltab]+[skillvenom]+[skilldeathsentry]+[skillfade]+[skillshadowmaster]) >= 1 && [sockets] == 3 # [maxquantity] == 1",
    "[name] == suwayyah && [quality] == normal # ([assassinskills]+[shadowdisciplinesskilltab]+[skillvenom]+[skilldeathsentry]+[skillfade]+[skillshadowmaster]) >= 1 && [sockets] == 0 # [maxquantity] == 1",
  ];
  NTIP.buildList(Fury);

  Config.Runewords.push([Runeword.Fury, "suwayyah"]);

  Config.KeepRunewords.push("[type] == assassinclaw # [lifeleech] >= 6 && [ias] == 40 && [itemdeadlystrike] == 33");

  // everything it gives in a weapon, including the runes
  require("../../Modules/RunewordPreview").setStats(Runeword.Fury, "Weapon", [
    { stat: sdk.stats.EnhancedDamage, min: 209, max: 209 },
    { stat: sdk.stats.IAS, min: 40, max: 40 },
    { stat: sdk.stats.PreventHeal, min: 1, max: 1 },
    { stat: sdk.stats.OpenWounds, min: 66, max: 66 },
    { stat: sdk.stats.LifeLeech, min: 6, max: 6 },
    { stat: sdk.stats.DeadlyStrike, min: 33, max: 33 },
    { stat: sdk.stats.SingleSkill, skill: sdk.skills.Frenzy, min: 5, max: 5 },
    { stat: sdk.stats.IgnoreTargetDefense, min: 1, max: 1 },
    { stat: sdk.stats.ToHitPercent, min: 20, max: 20 },
    { stat: sdk.stats.FractionalTargetAc, min: 25, max: 25 },
  ]);
})();
