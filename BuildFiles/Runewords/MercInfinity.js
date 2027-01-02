(function () {
  const Inf = [
    "[name] == BerRune",
    "[name] == MalRune",
    "[name] == IstRune",
    "([name] == thresher || [name] == crypticaxe || [name] == greatpoleaxe || [name] == giantthresher) && [flag] == ethereal && [quality] == normal # [Sockets] == 0 # [maxquantity] == 1",
    "([name] == thresher || [name] == crypticaxe || [name] == greatpoleaxe || [name] == giantthresher) && [quality] >= normal && [quality] <= Superior # [Sockets] == 4 # [maxquantity] == 1",
  ];
  NTIP.buildList(Inf);

  // Cube to Ber rune
  const needBer = function () {
    return !me.getOwned({ classid: sdk.items.runes.Ber }).length < 2;
  };
  if (needBer()) {
    if (me.checkItem({ name: sdk.locale.items.CalltoArms }).have || me.barbarian) {
      Config.Recipes.push([Recipe.Rune, "Ist Rune", { condition: needBer }]);
      Config.Recipes.push([Recipe.Rune, "Gul Rune", { condition: needBer }]);
      Config.Recipes.push([Recipe.Rune, "Vex Rune", { condition: needBer }]);
      Config.Recipes.push([Recipe.Rune, "Ohm Rune", { condition: needBer }]);
      Config.Recipes.push([Recipe.Rune, "Lo Rune", { condition: needBer }]);
    }

    Config.Recipes.push([Recipe.Rune, "Sur Rune", { condition: needBer }]);
    Config.Recipes.push([Recipe.Rune, "Ber Rune", { condition: needBer }]);
  }

  Config.Recipes.push([Recipe.Socket.Weapon, "giantthresher", Roll.Eth]);
  Config.Recipes.push([Recipe.Socket.Weapon, "greatpoleaxe", Roll.Eth]);
  Config.Recipes.push([Recipe.Socket.Weapon, "crypticaxe", Roll.Eth]);
  Config.Recipes.push([Recipe.Socket.Weapon, "thresher", Roll.Eth]);

  Config.Runewords.push([Runeword.Infinity, "giantthresher", Roll.All, 100]);
  Config.Runewords.push([Runeword.Infinity, "greatpoleaxe", Roll.All, 100]);
  Config.Runewords.push([Runeword.Infinity, "crypticaxe", Roll.All, 100]);
  Config.Runewords.push([Runeword.Infinity, "thresher", Roll.All, 100]);

  Config.KeepRunewords.push("[type] == polearm # [convictionaura] >= 12");

  // everything it gives in a weapon, including the runes
  require("../../Modules/RunewordPreview").setStats(Runeword.Infinity, "Weapon", [
    { stat: sdk.stats.EnhancedDamage, min: 255, max: 325 },
    { stat: sdk.stats.FRW, min: 35, max: 35 },
    { stat: sdk.stats.PerLevelVitality, min: 4, max: 4 },
    { stat: sdk.stats.SkillOnAura, skill: sdk.skills.Conviction, min: 12, max: 12 },
    { stat: sdk.stats.SkillOnKill, skill: sdk.skills.ChainLightning, level: 20, min: 50, max: 50 },
    { stat: sdk.stats.PassiveLightningPierce, min: 45, max: 55 },
    { stat: sdk.stats.ChargedSkill, skill: sdk.skills.CycloneArmor, level: 21, min: 30, max: 30 },
    { stat: sdk.stats.CrushingBlow, min: 40, max: 40 },
    { stat: sdk.stats.PreventHeal, min: 1, max: 1 },
    { stat: sdk.stats.MagicBonus, min: 30, max: 30 },
  ]);
})();
