(function () {
  const Sanctuary = [
    "[name] == KoRune # # [maxquantity] == 2",
    "[name] == MalRune",
    "[name] == hyperion && [flag] != ethereal && [quality] >= normal && [quality] <= superior # [sockets] == 3 # [maxquantity] == 1",
  ];
  NTIP.buildList(Sanctuary);

  // Cube to Mal rune
  const needMal = function () {
    return !me.getItem(sdk.items.runes.Mal);
  };
  if (needMal()) {
    Config.Recipes.push([Recipe.Rune, "Mal Rune", { condition: needMal }]);
  }

  // Cube to Ko rune
  const needKos = function () {
    return me.getOwned({ classid: sdk.items.runes.Ko }).length < 2;
  };
  if (needKos()) {
    Config.Recipes.push([Recipe.Rune, "Io Rune", { condition: needKos }]);
    Config.Recipes.push([Recipe.Rune, "Lum Rune", { condition: needKos }]);
    Config.Recipes.push([Recipe.Rune, "Ko Rune", { condition: needKos }]);
  }

  if (!me.getOwned({ classid: sdk.items.Hyperion, sockets: 3 }).length) {
    if (Storage.Stash.UsedSpacePercent() < 75) {
      NTIP.addLine("[name] == hyperion && [flag] != ethereal && [quality] == normal # [sockets] == 0 # [maxquantity] == 1");
      Config.Recipes.push([Recipe.Socket.Shield, "hyperion", Roll.NonEth]);
    }
  }

  Config.Runewords.push([Runeword.Sanctuary, "hyperion", Roll.NonEth, 99]);

  Config.KeepRunewords.push("[type] == shield # [fhr] >= 20 && [enhanceddefense] >= 130 && [fireresist] >= 50");

  // everything it gives in a shield, including the runes
  require("../../Modules/RunewordPreview").setStats(Runeword.Sanctuary, "Shield", [
    { stat: sdk.stats.ToBlock, min: 20, max: 20 },
    { stat: sdk.stats.FBR, min: 20, max: 20 },
    { stat: sdk.stats.ArmorPercent, min: 130, max: 160 },
    { stat: sdk.stats.ArmorClassVsMissile, min: 250, max: 250 },
    { stat: sdk.stats.FireResist, min: 50, max: 70 },
    { stat: sdk.stats.LightResist, min: 50, max: 70 },
    { stat: sdk.stats.ColdResist, min: 50, max: 70 },
    { stat: sdk.stats.PoisonResist, min: 50, max: 70 },
    { stat: sdk.stats.FHR, min: 20, max: 20 },
    { stat: sdk.stats.ChargedSkill, skill: sdk.skills.SlowMissiles, level: 12, min: 60, max: 60 },
    { stat: sdk.stats.Dexterity, min: 20, max: 20 },
    { stat: sdk.stats.MagicDamageReduction, min: 7, max: 7 },
  ]);
})();
