(function () {
  const Silence = [
    "[name] == EldRune # # [maxquantity] == 1",
    "[name] == TirRune # # [maxquantity] == 1",
    "[name] == DolRune # # [maxquantity] == 1",
    "[name] == HelRune # # [maxquantity] == 1",
    "[name] == IstRune",
    "[name] == VexRune",
  ];
  NTIP.buildList(Silence);

  /** @type {GetOwnedSettings} */
  const wanted = {
    classid: sdk.items.PhaseBlade,
    mode: sdk.items.mode.inStorage,
    sockets: 6,
    /** @param {ItemUnit} item */
    cb: function (item) {
      return item.isBaseType;
    }
  };

  // Have Vex before collecting base
  if (me.getItem(sdk.items.runes.Vex)) {
    NTIP.addLine("[name] == phaseblade && [quality] <= superior && [flag] != ethereal # [sockets] == 6 # [maxquantity] == 1");

    // Have Ist+Vex rune but do not have a base yet
    if (me.getItem(sdk.items.runes.Ist) && !me.getOwned(wanted).length) {
      NTIP.addLine("[name] == phaseblade && [quality] == normal && [flag] != ethereal # [sockets] == 0 # [maxquantity] == 1");
      Config.Recipes.push([Recipe.Socket.Weapon, "phaseblade"]);
    }
  }

  // Cube to Ist rune
  const needIst = function () {
    return !me.getItem(sdk.items.runes.Ist);
  };
  if (!me.getItem(sdk.items.runes.Ist)) {
    Config.Recipes.push([Recipe.Rune, "Mal Rune", { condition: needIst }]);
    Config.Recipes.push([Recipe.Rune, "Ist Rune", { condition: needIst }]);
  }

  // Cube to Vex rune
  const needVex = function () {
    return !me.getItem(sdk.items.runes.Vex);
  };
  if (!me.getItem(sdk.items.runes.Vex)) {
    Config.Recipes.push([Recipe.Rune, "Pul Rune", { condition: needVex }]);
    Config.Recipes.push([Recipe.Rune, "Um Rune", { condition: needVex }]);
    Config.Recipes.push([Recipe.Rune, "Mal Rune", { condition: needVex }]);
    Config.Recipes.push([Recipe.Rune, "Ist Rune", { condition: needVex }]);
    Config.Recipes.push([Recipe.Rune, "Gul Rune", { condition: needVex }]);
    Config.Recipes.push([Recipe.Rune, "Vex Rune", { condition: needVex }]);
  }

  Config.Runewords.push([Runeword.Silence, "phaseblade"]);
  Config.KeepRunewords.push("[type] == sword # [itemallskills] == 2 && [ias] == 20 && [fireresist] == 75");

  // everything it gives in a weapon, including the runes
  require("../../Modules/RunewordPreview").setStats(Runeword.Silence, "Weapon", [
    { stat: sdk.stats.ManaLeech, min: 11, max: 11 },
    { stat: sdk.stats.Stupidity, min: 33, max: 33 },
    { stat: sdk.stats.EnhancedDamage, min: 200, max: 200 },
    { stat: sdk.stats.IAS, min: 20, max: 20 },
    { stat: sdk.stats.FireResist, min: 75, max: 75 },
    { stat: sdk.stats.LightResist, min: 75, max: 75 },
    { stat: sdk.stats.ColdResist, min: 75, max: 75 },
    { stat: sdk.stats.PoisonResist, min: 75, max: 75 },
    { stat: sdk.stats.AllSkills, min: 2, max: 2 },
    { stat: sdk.stats.FHR, min: 20, max: 20 },
    { stat: sdk.stats.Howl, min: 32, max: 32 },
    { stat: sdk.stats.UndeadtoHit, min: 50, max: 50 },
    { stat: sdk.stats.UndeadDamagePercent, min: 75, max: 75 },
    { stat: sdk.stats.ReqPercent, min: -20, max: -20 },
    { stat: sdk.stats.MagicBonus, min: 30, max: 30 },
    { stat: sdk.stats.ManaAfterKill, min: 2, max: 2 },
  ]);
})();
