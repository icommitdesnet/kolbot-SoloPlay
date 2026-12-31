(function () {
  const Duress = [
    "[name] == ShaelRune # # [maxquantity] == 1",
    "[name] == UmRune # # [maxquantity] == 1",
    "[name] == ThulRune # # [maxquantity] == 1",
  ];
  NTIP.buildList(Duress);

  // Cube to Um rune
  const needUm = function () {
    return !me.getItem(sdk.items.runes.Um);
  };
  if (!me.getItem(sdk.items.runes.Um)) {
    Config.Recipes.push([Recipe.Rune, "Lum Rune", { condition: needUm }]);
    Config.Recipes.push([Recipe.Rune, "Ko Rune", { condition: needUm }]);
    Config.Recipes.push([Recipe.Rune, "Fal Rune", { condition: needUm }]);
    Config.Recipes.push([Recipe.Rune, "Lem Rune", { condition: needUm }]);
    Config.Recipes.push([Recipe.Rune, "Pul Rune", { condition: needUm }]);
    Config.Recipes.push([Recipe.Rune, "Um Rune", { condition: needUm }]);
  }

  // Have Um and Shael runes before looking for base
  if (me.getItem(sdk.items.runes.Um) && me.getItem(sdk.items.runes.Shael)) {
    NTIP.addLine("([name] == archonplate || [name] == demonhidearmor || [name] == duskshroud || [name] == ghostarmor || [name] == boneweave || [name] == serpentskinarmor || [name] == trellisedarmor || [name] == wyrmhide) && [flag] != ethereal && [quality] >= normal && [quality] <= superior # [sockets] == 3 # [maxquantity] == 1");
  }

  Config.Runewords.push([Runeword.Duress, "archonplate"]);
  Config.Runewords.push([Runeword.Duress, "demonhidearmor"]);
  Config.Runewords.push([Runeword.Duress, "duskshroud"]);
  Config.Runewords.push([Runeword.Duress, "ghostarmor"]);
  Config.Runewords.push([Runeword.Duress, "boneweave"]);
  Config.Runewords.push([Runeword.Duress, "serpentskinarmor"]);
  Config.Runewords.push([Runeword.Duress, "trellisedarmor"]);
  Config.Runewords.push([Runeword.Duress, "wyrmhide"]);

  Config.KeepRunewords.push("[type] == armor # [coldresist] == 45");

  // everything it gives in an armor, including the runes
  require("../../Modules/RunewordPreview").setStats(Runeword.Duress, "Armor", [
    { stat: sdk.stats.ColdMinDamage, min: 37, max: 37 },
    { stat: sdk.stats.ColdMaxDamage, min: 133, max: 133 },
    { stat: sdk.stats.ColdLength, min: 50, max: 50 },
    { stat: sdk.stats.EnhancedDamage, min: 10, max: 20 },
    { stat: sdk.stats.ArmorPercent, min: 150, max: 200 },
    { stat: sdk.stats.FHR, min: 40, max: 40 },
    { stat: sdk.stats.OpenWounds, min: 33, max: 33 },
    { stat: sdk.stats.CrushingBlow, min: 15, max: 15 },
    { stat: sdk.stats.StaminaDrainPct, min: -20, max: -20 },
    { stat: sdk.stats.FireResist, min: 15, max: 15 },
    { stat: sdk.stats.LightResist, min: 15, max: 15 },
    { stat: sdk.stats.ColdResist, min: 45, max: 45 },
    { stat: sdk.stats.PoisonResist, min: 15, max: 15 },
  ]);
})();
