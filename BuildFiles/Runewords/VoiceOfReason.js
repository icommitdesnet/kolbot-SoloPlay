(function () {
  const VoiceofReason = [
    "[name] == LemRune",
    "[name] == KoRune",
    "[name] == ElRune # # [maxquantity] == 1",
    "[name] == EldRune # # [maxquantity] == 1",
  ];
  NTIP.buildList(VoiceofReason);

  if (me.barbarian) {
    // Have Lem and Ko runes before looking for normal base
    if (me.getItem(sdk.items.runes.Lem) && me.getItem(sdk.items.runes.Ko)) {
      NTIP.addLine("[type] == sword && [flag] != ethereal && [quality] >= normal && [quality] <= superior && [wsm] <= 10 && [strreq] <= 150 # [sockets] == 4");
      NTIP.addLine("([name] == legendsword || [name] == highlandblade || [name] == balrogblade || [name] == championsword || [name] == colossussword) && [flag] != ethereal && [quality] >= normal && [quality] <= superior # [sockets] == 4");
    } else {
      NTIP.addLine("([name] == legendsword || [name] == highlandblade || [name] == balrogblade || [name] == championsword || [name] == colossussword) && [flag] != ethereal && [quality] == superior # [enhanceddamage] >= 5 && [sockets] == 4");
    }

    Config.Runewords.push([Runeword.VoiceofReason, "dimensionalblade"]);
    Config.Runewords.push([Runeword.VoiceofReason, "battlesword"]);
    Config.Runewords.push([Runeword.VoiceofReason, "runesword"]);
    Config.Runewords.push([Runeword.VoiceofReason, "conquestsword"]);
    Config.Runewords.push([Runeword.VoiceofReason, "crypticsword"]);
    Config.Runewords.push([Runeword.VoiceofReason, "phaseblade"]);
    Config.Runewords.push([Runeword.VoiceofReason, "tusksword"]);
    Config.Runewords.push([Runeword.VoiceofReason, "zweihander"]);
    Config.Runewords.push([Runeword.VoiceofReason, "legendsword"]);
    Config.Runewords.push([Runeword.VoiceofReason, "highlandblade"]);
    Config.Runewords.push([Runeword.VoiceofReason, "balrogblade"]);
    Config.Runewords.push([Runeword.VoiceofReason, "championsword"]);
    Config.Runewords.push([Runeword.VoiceofReason, "colossussword"]);
  }

  if (me.paladin) {
    NTIP.addLine("[name] == phaseblade && [quality] == normal # ([sockets] == 0 || [sockets] == 4) # [maxquantity] == 1");

    // Cube to Lem rune
    const needLem = function () {
      return !me.getItem(sdk.items.runes.Lem);
    };
    if (!me.getItem(sdk.items.runes.Lem)) {
      Config.Recipes.push([Recipe.Rune, "Lem Rune", { condition: needLem }]);
    }

    Config.Recipes.push([Recipe.Socket.Weapon, "phaseblade", Roll.NonEth]);
    Config.Runewords.push([Runeword.VoiceofReason, "phaseblade"]);
  }

  Config.KeepRunewords.push("[type] == sword # [passivecoldpierce] >= 24");

  // everything it gives in a weapon, including the runes
  require("../../Modules/RunewordPreview").setStats(Runeword.VoiceofReason, "Weapon", [
    { stat: sdk.stats.DemonDamagePercent, min: 220, max: 350 },
    { stat: sdk.stats.UndeadDamagePercent, min: 355, max: 375 },
    { stat: sdk.stats.ColdMinDamage, min: 100, max: 100 },
    { stat: sdk.stats.ColdMaxDamage, min: 220, max: 220 },
    { stat: sdk.stats.ColdLength, min: 100, max: 220 },
    { stat: sdk.stats.PassiveColdPierce, min: 24, max: 24 },
    { stat: sdk.stats.SkillOnHit, skill: sdk.skills.IceBlast, level: 20, min: 18, max: 18 },
    { stat: sdk.stats.SkillOnHit, skill: sdk.skills.FrozenOrb, level: 13, min: 15, max: 15 },
    { stat: sdk.stats.CannotbeFrozen, min: 1, max: 1 },
    { stat: sdk.stats.GoldBonus, min: 75, max: 75 },
    { stat: sdk.stats.Dexterity, min: 10, max: 10 },
    { stat: sdk.stats.LightRadius, min: 1, max: 1 },
    { stat: sdk.stats.ToHit, min: 50, max: 50 },
    { stat: sdk.stats.UndeadtoHit, min: 50, max: 50 },
  ]);
})();
