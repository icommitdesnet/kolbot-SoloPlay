(function () {
  const Lawbringer = [
    "[name] == AmnRune # # [maxquantity] == 1",
    "[name] == LemRune",
    "[name] == KoRune",
  ];
  NTIP.buildList(Lawbringer);

  // Have Lem and Ko runes before looking for normal base
  if (me.getItem(sdk.items.runes.Lem) && me.getItem(sdk.items.runes.Ko)) {
    NTIP.addLine("[type] == sword && [flag] != ethereal && [quality] >= normal && [quality] <= superior && [wsm] <= 10 && [strreq] <= 150 # [sockets] == 3");
    NTIP.addLine("([name] == legendsword || [name] == highlandblade || [name] == balrogblade || [name] == championsword || [name] == colossussword) && [flag] != ethereal && [quality] >= normal && [quality] <= superior # [sockets] == 3");
  } else {
    NTIP.addLine("([name] == legendsword || [name] == highlandblade || [name] == balrogblade || [name] == championsword || [name] == colossussword) && [flag] != ethereal && [quality] == superior # [enhanceddamage] >= 5 && [sockets] == 3");
  }

  Config.Runewords.push([Runeword.Lawbringer, "dimensionalblade"]);
  Config.Runewords.push([Runeword.Lawbringer, "battlesword"]);
  Config.Runewords.push([Runeword.Lawbringer, "runesword"]);
  Config.Runewords.push([Runeword.Lawbringer, "conquestsword"]);
  Config.Runewords.push([Runeword.Lawbringer, "crypticsword"]);
  Config.Runewords.push([Runeword.Lawbringer, "phaseblade"]);
  Config.Runewords.push([Runeword.Lawbringer, "espandon"]);
  Config.Runewords.push([Runeword.Lawbringer, "tusksword"]);
  Config.Runewords.push([Runeword.Lawbringer, "zweihander"]);
  Config.Runewords.push([Runeword.Lawbringer, "legendsword"]);
  Config.Runewords.push([Runeword.Lawbringer, "highlandblade"]);
  Config.Runewords.push([Runeword.Lawbringer, "balrogblade"]);
  Config.Runewords.push([Runeword.Lawbringer, "championsword"]);
  Config.Runewords.push([Runeword.Lawbringer, "colossussword"]);

  Config.KeepRunewords.push("[type] == sword # [sanctuaryaura] >= 16");

  // everything it gives in a weapon, including the runes
  require("../../Modules/RunewordPreview").setStats(Runeword.Lawbringer, "Weapon", [
    { stat: sdk.stats.ColdMinDamage, min: 130, max: 130 },
    { stat: sdk.stats.ColdMaxDamage, min: 180, max: 180 },
    { stat: sdk.stats.ColdLength, min: 130, max: 180 },
    { stat: sdk.stats.FireMinDamage, min: 150, max: 150 },
    { stat: sdk.stats.FireMaxDamage, min: 210, max: 210 },
    { stat: sdk.stats.SkillOnAura, skill: sdk.skills.Sanctuary, min: 16, max: 18 },
    { stat: sdk.stats.SkillOnHit, skill: sdk.skills.Decrepify, level: 15, min: 20, max: 20 },
    { stat: sdk.stats.ArmorClassVsMissile, min: 200, max: 250 },
    { stat: sdk.stats.RestinPeace, min: 1, max: 1 },
    { stat: sdk.stats.FractionalTargetAc, min: 50, max: 50 },
    { stat: sdk.stats.LifeLeech, min: 7, max: 7 },
    { stat: sdk.stats.GoldBonus, min: 75, max: 75 },
    { stat: sdk.stats.Dexterity, min: 10, max: 10 },
  ]);
})();
