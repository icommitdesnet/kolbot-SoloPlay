(function () {
  const Malice = [
    "[name] == IthRune # # [maxquantity] == 1",
    "[name] == ElRune # # [maxquantity] == 1",
    "[name] == EthRune # # [maxquantity] == 1",
    "[type] == sword && [flag] != ethereal && [quality] >= normal && [quality] <= superior && [wsm] <= 10 && [strreq] <= 150 # [sockets] == 3 # [maxquantity] == 1",
  ];
  NTIP.buildList(Malice);

  Config.Runewords.push([Runeword.Malice, "crystalsword"]);
  Config.Runewords.push([Runeword.Malice, "broadsword"]);
  Config.Runewords.push([Runeword.Malice, "longsword"]);
  Config.Runewords.push([Runeword.Malice, "warsword"]);
  Config.Runewords.push([Runeword.Malice, "giantsword"]);
  Config.Runewords.push([Runeword.Malice, "flamberge"]);
  Config.Runewords.push([Runeword.Malice, "espandon"]);
  Config.Runewords.push([Runeword.Malice, "tusksword"]);
  Config.Runewords.push([Runeword.Malice, "zweihander"]);

  Config.KeepRunewords.push("[type] == sword # [enhanceddamage] >= 33 && [tohit] >= 50");

  // everything it gives in a weapon, including the runes
  require("../../Modules/RunewordPreview").setStats(Runeword.Malice, "Weapon", [
    { stat: sdk.stats.OpenWounds, min: 100, max: 100 },
    { stat: sdk.stats.DamageTargetAc, min: -100, max: -100 },
    { stat: sdk.stats.PreventHeal, min: 1, max: 1 },
    { stat: sdk.stats.EnhancedDamage, min: 33, max: 33 },
    { stat: sdk.stats.HpRegen, min: -5, max: -5 },
    { stat: sdk.stats.MaxDamage, min: 9, max: 9 },
    { stat: sdk.stats.ToHit, min: 50, max: 50 },
    { stat: sdk.stats.FractionalTargetAc, min: 25, max: 25 },
  ]);
})();
