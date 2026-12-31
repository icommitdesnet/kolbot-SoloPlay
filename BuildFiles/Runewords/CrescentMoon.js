(function () {
  const Crescent = [
    "[name] == ShaelRune # # [maxquantity] == 2",
    "[name] == UmRune",
    "[name] == TirRune # # [maxquantity] == 1",
  ];
  NTIP.buildList(Crescent);

  const needUm = function () {
    return !me.getItem(sdk.items.runes.Um);
  };
  
  if (me.barbarian) {
    // Cube to Um Rune
    if (!me.getItem(sdk.items.runes.Um)) {
      Config.Recipes.push([Recipe.Rune, "Um Rune", { condition: needUm }]);
    }

    // Have Shael and Um runes before looking for base
    if (me.getItem(sdk.items.runes.Shael) && me.getItem(sdk.items.runes.Um)) {
      NTIP.addLine("[type] == sword && [flag] != ethereal && [quality] >= normal && [quality] <= superior && [wsm] <= 10 && [strreq] <= 150 # [sockets] == 3");
      NTIP.addLine("([name] == legendsword || [name] == highlandblade || [name] == balrogblade || [name] == championsword || [name] == colossussword) && [flag] != ethereal && [quality] >= normal && [quality] <= superior # [sockets] == 3");
    } else {
      NTIP.addLine("([name] == legendsword || [name] == highlandblade || [name] == balrogblade || [name] == championsword || [name] == colossussword) && [flag] != ethereal && [quality] == superior # [enhanceddamage] >= 5 && [sockets] == 3");
    }

    Config.Runewords.push([Runeword.CrescentMoon, "dimensionalblade"]);
    Config.Runewords.push([Runeword.CrescentMoon, "battlesword"]);
    Config.Runewords.push([Runeword.CrescentMoon, "runesword"]);
    Config.Runewords.push([Runeword.CrescentMoon, "conquestsword"]);
    Config.Runewords.push([Runeword.CrescentMoon, "crypticsword"]);
    Config.Runewords.push([Runeword.CrescentMoon, "phaseblade"]);
    Config.Runewords.push([Runeword.CrescentMoon, "espandon"]);
    Config.Runewords.push([Runeword.CrescentMoon, "tusksword"]);
    Config.Runewords.push([Runeword.CrescentMoon, "zweihander"]);
    Config.Runewords.push([Runeword.CrescentMoon, "legendsword"]);
    Config.Runewords.push([Runeword.CrescentMoon, "highlandblade"]);
    Config.Runewords.push([Runeword.CrescentMoon, "balrogblade"]);
    Config.Runewords.push([Runeword.CrescentMoon, "championsword"]);
    Config.Runewords.push([Runeword.CrescentMoon, "colossussword"]);
  }

  if (me.paladin) {
    NTIP.addLine("[name] == phaseblade && [quality] == normal # ([sockets] == 0 || [sockets] == 3) # [maxquantity] == 1");

    // Cube to Um rune
    if (!me.getItem(sdk.items.runes.Um)) {
      Config.Recipes.push([Recipe.Rune, "Fal Rune", { condition: needUm }]);
      Config.Recipes.push([Recipe.Rune, "Lem Rune", { condition: needUm }]);
      Config.Recipes.push([Recipe.Rune, "Pul Rune", { condition: needUm }]);
      Config.Recipes.push([Recipe.Rune, "Um Rune", { condition: needUm }]);
    }

    Config.Recipes.push([Recipe.Socket.Weapon, "phaseblade", Roll.NonEth]);
    Config.Runewords.push([Runeword.CrescentMoon, "phaseblade"]);
  }

  Config.KeepRunewords.push("[type] == sword # [ias] >= 20 && [passiveltngpierce] >= 35");

  // everything it gives in a weapon, including the runes
  require("../../Modules/RunewordPreview").setStats(Runeword.CrescentMoon, "Weapon", [
    { stat: sdk.stats.PassiveLightningPierce, min: 35, max: 35 },
    { stat: sdk.stats.IgnoreTargetDefense, min: 1, max: 1 },
    { stat: sdk.stats.EnhancedDamage, min: 180, max: 220 },
    { stat: sdk.stats.AbsorbMagic, min: 9, max: 11 },
    { stat: sdk.stats.ChargedSkill, skill: sdk.skills.SpiritWolf, level: 18, min: 30, max: 30 },
    { stat: sdk.stats.SkillOnHit, skill: sdk.skills.StaticField, level: 13, min: 7, max: 7 },
    { stat: sdk.stats.SkillOnHit, skill: sdk.skills.ChainLightning, level: 17, min: 10, max: 10 },
    { stat: sdk.stats.IAS, min: 20, max: 20 },
    { stat: sdk.stats.OpenWounds, min: 25, max: 25 },
    { stat: sdk.stats.ManaAfterKill, min: 2, max: 2 },
  ]);
})();
