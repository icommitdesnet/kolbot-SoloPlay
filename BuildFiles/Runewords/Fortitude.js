(function () {
  const Fortitude = [
    "[name] == ElRune # # [maxquantity] == 1",
    "[name] == SolRune # # [maxquantity] == 1",
    "[name] == DolRune # # [maxquantity] == 1",
    "[name] == LoRune",
  ];
  NTIP.buildList(Fortitude);

  /** @type {GetOwnedSettings} */
  const wanted = {
    itemType: sdk.items.type.Armor,
    mode: sdk.items.mode.inStorage,
    ethereal: false,
    sockets: 4,
    /** @param {ItemUnit} item */
    cb: function (item) {
      return item.isBaseType
        && [sdk.items.ArchonPlate, sdk.items.DuskShroud, sdk.items.Wyrmhide].includes(item.classid);
    }
  };

  // Have Lo rune before looking for normal base
  if (me.getItem(sdk.items.runes.Lo)) {
    if (!me.getOwned(wanted).length) {
      NTIP.addLine("([name] == archonplate || [name] == duskshroud || [name] == wyrmhide) && [flag] != ethereal && [quality] >= normal && [quality] <= superior # [sockets] == 0 # [maxquantity] == 1");
    }

    NTIP.addLine("([name] == archonplate || [name] == duskshroud || [name] == wyrmhide) && [flag] != ethereal && [quality] >= normal && [quality] <= superior # [sockets] == 4 # [maxquantity] == 1");
  } else {
    NTIP.addLine("([name] == archonplate || [name] == duskshroud || [name] == wyrmhide) && [flag] != ethereal && [quality] == superior # [enhanceddefense] >= 10 && [sockets] == 4 # [maxquantity] == 1");
  }

  // Cube to Lo rune
  const needLo = function () {
    return !me.getItem(sdk.items.runes.Lo);
  };
  if (!me.getItem(sdk.items.runes.Lo)) {
    Config.Recipes.push([Recipe.Rune, "Gul Rune", { condition: needLo }]);
    Config.Recipes.push([Recipe.Rune, "Vex Rune", { condition: needLo }]);
    Config.Recipes.push([Recipe.Rune, "Ohm Rune", { condition: needLo }]);
    Config.Recipes.push([Recipe.Rune, "Lo Rune", { condition: needLo }]);
  }

  Config.Recipes.push([Recipe.Socket.Armor, "archonplate", Roll.NonEth]);
  Config.Recipes.push([Recipe.Socket.Armor, "duskshroud", Roll.NonEth]);
  Config.Recipes.push([Recipe.Socket.Armor, "wyrmhide", Roll.NonEth]);

  Config.Runewords.push([Runeword.Fortitude, "archonplate"]);
  Config.Runewords.push([Runeword.Fortitude, "duskshroud"]);
  Config.Runewords.push([Runeword.Fortitude, "wyrmhide"]);

  Config.KeepRunewords.push("[type] == armor # [enhanceddefense] >= 200 && [enhanceddamage] >= 300");

  // everything it gives in an armor, including the runes
  require("../../Modules/RunewordPreview").setStats(Runeword.Fortitude, "Armor", [
    { stat: sdk.stats.ArmorPercent, min: 200, max: 200 },
    { stat: sdk.stats.EnhancedDamage, min: 300, max: 300 },
    { stat: sdk.stats.FCR, min: 25, max: 25 },
    { stat: sdk.stats.SkillWhenStruck, skill: sdk.skills.ChillingArmor, level: 15, min: 20, max: 20 },
    { stat: sdk.stats.DamagetoMana, min: 12, max: 12 },
    { stat: sdk.stats.PerLevelHp, min: 8 * 256, max: 12 * 256 },
    { stat: sdk.stats.FireResist, min: 25, max: 30 },
    { stat: sdk.stats.LightResist, min: 25, max: 30 },
    { stat: sdk.stats.ColdResist, min: 25, max: 30 },
    { stat: sdk.stats.PoisonResist, min: 25, max: 30 },
    { stat: sdk.stats.LightRadius, min: 1, max: 1 },
    { stat: sdk.stats.Defense, min: 15, max: 15 },
    { stat: sdk.stats.NormalDamageReduction, min: 7, max: 7 },
    { stat: sdk.stats.HpRegen, min: 7, max: 7 },
    { stat: sdk.stats.MaxLightResist, min: 5, max: 5 },
  ]);
})();
