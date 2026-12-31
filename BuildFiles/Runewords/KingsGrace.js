(function () {
  const KingsGrace = [
    "[name] == AmnRune # # [maxquantity] == 1",
    "[name] == RalRune # # [maxquantity] == 1",
    "[name] == ThulRune # # [maxquantity] == 1",
    "[type] == sword && [flag] != ethereal && [quality] >= normal && [quality] <= superior && [wsm] <= 10 && [strreq] <= 150 # [sockets] == 3 # [maxquantity] == 1",
    "([name] == legendsword || [name] == highlandblade || [name] == balrogblade || [name] == colossussword) && [flag] != ethereal && [quality] >= normal && [quality] <= superior # [sockets] == 3 # [maxquantity] == 1",
  ];
  NTIP.buildList(KingsGrace);

  Config.Runewords.push([Runeword.KingsGrace, "broadsword"]);
  Config.Runewords.push([Runeword.KingsGrace, "longsword"]);
  Config.Runewords.push([Runeword.KingsGrace, "warsword"]);
  Config.Runewords.push([Runeword.KingsGrace, "giantsword"]);
  Config.Runewords.push([Runeword.KingsGrace, "flamberge"]);
  Config.Runewords.push([Runeword.KingsGrace, "dimensionalblade"]);
  Config.Runewords.push([Runeword.KingsGrace, "battlesword"]);
  Config.Runewords.push([Runeword.KingsGrace, "runesword"]);
  Config.Runewords.push([Runeword.KingsGrace, "ancientsword"]);
  Config.Runewords.push([Runeword.KingsGrace, "espandon"]);
  Config.Runewords.push([Runeword.KingsGrace, "tusksword"]);
  Config.Runewords.push([Runeword.KingsGrace, "zweihander"]);
  Config.Runewords.push([Runeword.KingsGrace, "legendsword"]);
  Config.Runewords.push([Runeword.KingsGrace, "highlandblade"]);
  Config.Runewords.push([Runeword.KingsGrace, "balrogblade"]);
  Config.Runewords.push([Runeword.KingsGrace, "colossussword"]);

  Config.KeepRunewords.push("[type] == sword # [enhanceddamage] >= 100 && [lifeleech] >= 7");

  // everything it gives in a weapon, including the runes
  require("../../Modules/RunewordPreview").setStats(Runeword.KingsGrace, "Weapon", [
    { stat: sdk.stats.EnhancedDamage, min: 100, max: 100 },
    { stat: sdk.stats.ToHit, min: 150, max: 150 },
    { stat: sdk.stats.DemonDamagePercent, min: 100, max: 100 },
    { stat: sdk.stats.UndeadDamagePercent, min: 50, max: 50 },
    { stat: sdk.stats.DemontoHit, min: 100, max: 100 },
    { stat: sdk.stats.UndeadtoHit, min: 100, max: 100 },
    { stat: sdk.stats.LifeLeech, min: 7, max: 7 },
    { stat: sdk.stats.FireMinDamage, min: 5, max: 5 },
    { stat: sdk.stats.FireMaxDamage, min: 30, max: 30 },
    { stat: sdk.stats.ColdMinDamage, min: 3, max: 3 },
    { stat: sdk.stats.ColdMaxDamage, min: 14, max: 14 },
    { stat: sdk.stats.ColdLength, min: 75, max: 75 },
  ]);
})();
