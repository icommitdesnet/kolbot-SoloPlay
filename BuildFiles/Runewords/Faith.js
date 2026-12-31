(function () {
  const FaithRunes = [
    "[name] == OhmRune",
    "[name] == JahRune",
    "[name] == EldRune # # [maxquantity] == 1",
    "[name] == LemRune # # [maxquantity] == 1",
  ];
  NTIP.buildList(FaithRunes);
  
  const needJah = function () {
    return !me.getItem(sdk.items.runes.Jah);
  };
  // Cube to Ohm and Keep cubing to Jah rune
  if (me.getOwned({ classid: sdk.items.runes.Ohm }).length > 1
    && me.checkItem({ name: sdk.locale.items.CalltoArms }).have) {
    if (!me.getItem(sdk.items.runes.Jah)) {
      Config.Recipes.push([Recipe.Rune, "Ist Rune", { condition: needJah }]);
      Config.Recipes.push([Recipe.Rune, "Gul Rune", { condition: needJah }]);
      Config.Recipes.push([Recipe.Rune, "Vex Rune", { condition: needJah }]);
      Config.Recipes.push([Recipe.Rune, "Ohm Rune", { condition: needJah }]);
    }
    Config.Recipes.push([Recipe.Rune, "Lo Rune", { condition: needJah }]);
  }
  // Cube to Jah rune
  if (!me.getItem(sdk.items.runes.Jah)
    && me.checkItem({ name: sdk.locale.items.ChainsofHonor }).have) {
    Config.Recipes.push([Recipe.Rune, "Lo Rune", { condition: needJah }]);
    Config.Recipes.push([Recipe.Rune, "Sur Rune", { condition: needJah }]);
    Config.Recipes.push([Recipe.Rune, "Ber Rune", { condition: needJah }]);
    Config.Recipes.push([Recipe.Rune, "Jah Rune", { condition: needJah }]);
  }

  /** @type {GetOwnedSettings} */
  const wanted = {
    itemType: sdk.items.type.AmazonBow,
    mode: sdk.items.mode.inStorage,
    sockets: 4,
    /** @param {ItemUnit} item */
    cb: function (item) {
      return item.isBaseType;
    }
  };

  if (me.amazon) {
    if (me.getItem(sdk.items.runes.Lo) && me.getItem(sdk.items.runes.Jah)) {
      if (!me.getOwned(wanted).length) {
        NTIP.addLine("[name] == grandmatronbow && [quality] == normal # [bowandcrossbowskilltab] == 3 && [sockets] == 0 # [maxquantity] == 1");
      }

      NTIP.addLine("[name] == grandmatronbow && [quality] >= normal && [quality] <= superior # [bowandcrossbowskilltab] >= 1 && [sockets] == 4 # [maxquantity] == 1");
    } else {
      NTIP.addLine("[name] == grandmatronbow && [quality] == superior # [bowandcrossbowskilltab] == 3 && [enhanceddamage] >= 5 && [sockets] == 4 # [maxquantity] == 1");
    }

    Config.Runewords.push([Runeword.Faith, "grandmatronbow"]);
    Config.Recipes.push([Recipe.Socket.Bow, "grandmatronbow"]);
  } else {
    if (me.getItem(sdk.items.runes.Lo) && me.getItem(sdk.items.runes.Jah)) {
      wanted.itemType = sdk.items.type.Bow;
      
      if (!me.getOwned(wanted).length) {
        NTIP.addLine("([name] == wardbow || [name] == bladebow || [name] == diamonbow) && [quality] == superior # [enhanceddamage] >= 5 && [sockets] == 4 # [maxquantity] == 1");
      } else {
        NTIP.addLine("([name] == wardbow || [name] == bladebow || [name] == diamonbow) && [quality] == superior # [enhanceddamage] == 15 && [sockets] == 4 # [maxquantity] == 1");
      }

      Config.Runewords.push([Runeword.Faith, "wardbow"]);
      Config.Runewords.push([Runeword.Faith, "bladebow"]);
      Config.Runewords.push([Runeword.Faith, "diamonbow"]);
    }
  }

  Config.KeepRunewords.push("([type] == bow || [type] == amazonbow) && [flag] == runeword # [fanaticismaura] >= 12 && [itemallskills] >= 1");

  // everything it gives in a weapon, including the runes
  require("../../Modules/RunewordPreview").setStats(Runeword.Faith, "Weapon", [
    { stat: sdk.stats.EnhancedDamage, min: 330, max: 330 },
    { stat: sdk.stats.ToHitPercent, min: 300, max: 300 },
    { stat: sdk.stats.FireMinDamage, min: 120, max: 120 },
    { stat: sdk.stats.FireMaxDamage, min: 120, max: 120 },
    { stat: sdk.stats.FireResist, min: 15, max: 15 },
    { stat: sdk.stats.LightResist, min: 15, max: 15 },
    { stat: sdk.stats.ColdResist, min: 15, max: 15 },
    { stat: sdk.stats.PoisonResist, min: 15, max: 15 },
    { stat: sdk.stats.SkillOnAura, skill: sdk.skills.Fanaticism, min: 12, max: 15 },
    { stat: sdk.stats.AllSkills, min: 1, max: 2 },
    { stat: sdk.stats.IgnoreTargetDefense, min: 1, max: 1 },
    { stat: sdk.stats.GoldBonus, min: 75, max: 75 },
    { stat: sdk.stats.UndeadtoHit, min: 50, max: 50 },
    { stat: sdk.stats.UndeadDamagePercent, min: 75, max: 75 },
  ]);
})();
