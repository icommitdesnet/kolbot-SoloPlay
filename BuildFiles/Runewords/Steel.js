(function () {
  const Steel = [
    "[name] == TirRune # # [maxquantity] == 2",
    "[name] == ElRune # # [maxquantity] == 2",
  ];
  NTIP.buildList(Steel);
  const leftArmTier = me.equipped.get(sdk.body.LeftArm).tier;
  const commonType = "[type] == sword && [flag] != ethereal";
  const commonQuality = "[quality] >= normal && [quality] <= superior";
  const commonStat = "[wsm] <= 10 && [strreq] <= 150";

  if (leftArmTier < 500 && leftArmTier > 395) {
    NTIP.addLine(commonType + " && " + commonQuality + " && " + commonStat + " && [class] == elite # [sockets] == 2 # [maxquantity] == 1");
  } else if (leftArmTier < 500 && leftArmTier > 278) {
    NTIP.addLine(commonType + " && " + commonQuality + " && " + commonStat + " && [class] > normal # [sockets] == 2 # [maxquantity] == 1");
  } else {
    NTIP.addLine(commonType + " && [quality] == superior && " + commonStat + " # [enhanceddamage] >= 10 && [sockets] == 2 # [maxquantity] == 1");
  }

  Config.Runewords.push([Runeword.Steel, "shortsword"]);
  Config.Runewords.push([Runeword.Steel, "scimitar"]);
  Config.Runewords.push([Runeword.Steel, "sabre"]);
  Config.Runewords.push([Runeword.Steel, "crystalsword"]);
  Config.Runewords.push([Runeword.Steel, "broadsword"]);
  Config.Runewords.push([Runeword.Steel, "longsword"]);
  Config.Runewords.push([Runeword.Steel, "warsword"]);
  Config.Runewords.push([Runeword.Steel, "giantsword"]);
  Config.Runewords.push([Runeword.Steel, "flamberge"]);
  Config.Runewords.push([Runeword.Steel, "gladius"]);
  Config.Runewords.push([Runeword.Steel, "cutlass"]);
  Config.Runewords.push([Runeword.Steel, "shamshir"]);
  Config.Runewords.push([Runeword.Steel, "dimensionalblade"]);
  Config.Runewords.push([Runeword.Steel, "battlesword"]);
  Config.Runewords.push([Runeword.Steel, "runesword"]);
  Config.Runewords.push([Runeword.Steel, "ancientsword"]);
  Config.Runewords.push([Runeword.Steel, "espandon"]);
  Config.Runewords.push([Runeword.Steel, "tusksword"]);
  Config.Runewords.push([Runeword.Steel, "zweihander"]);
  Config.Runewords.push([Runeword.Steel, "falcata"]);
  Config.Runewords.push([Runeword.Steel, "ataghan"]);
  Config.Runewords.push([Runeword.Steel, "elegantblade"]);
  Config.Runewords.push([Runeword.Steel, "phaseblade"]);
  Config.Runewords.push([Runeword.Steel, "conquestsword"]);
  Config.Runewords.push([Runeword.Steel, "crypticsword"]);
  Config.Runewords.push([Runeword.Steel, "mythicalsword"]);

  Config.KeepRunewords.push("[type] == sword # [enhanceddamage] >= 20 && [ias] >= 25");

  // everything it gives in a weapon, including the runes
  require("../../Modules/RunewordPreview").setStats(Runeword.Steel, "Weapon", [
    { stat: sdk.stats.IAS, min: 25, max: 25 },
    { stat: sdk.stats.MinDamage, min: 3, max: 3 },
    { stat: sdk.stats.MaxDamage, min: 3, max: 3 },
    { stat: sdk.stats.OpenWounds, min: 50, max: 50 },
    { stat: sdk.stats.EnhancedDamage, min: 20, max: 20 },
    { stat: sdk.stats.ManaAfterKill, min: 2, max: 2 },
    { stat: sdk.stats.LightRadius, min: 1, max: 1 },
    { stat: sdk.stats.ToHit, min: 50, max: 50 },
  ]);
})();
