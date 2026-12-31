(function () {
  if (!me.checkItem({ name: sdk.locale.items.Spirit, itemtype: sdk.items.type.Sword }).have
    && !me.hell) {
    const SpiritSword = [
      "[name] == TalRune # # [maxquantity] == 1",
      "[name] == ThulRune # # [maxquantity] == 1",
      "[name] == OrtRune # # [maxquantity] == 1",
      "[name] == AmnRune # # [maxquantity] == 1",
    ];
    NTIP.buildList(SpiritSword);

    // Cube to Amn Rune
    const needAmn = function () {
      return !me.getItem(sdk.items.runes.Amn);
    };
    if (!me.getItem(sdk.items.runes.Amn)) {
      Config.Recipes.push([Recipe.Rune, "Ort Rune", { condition: needAmn }]);
      Config.Recipes.push([Recipe.Rune, "Thul Rune", { condition: needAmn }]);
      Config.Recipes.push([Recipe.Rune, "Amn Rune", { condition: needAmn }]);
    }

    if (!me.barbarian) {
      NTIP.addLine("([name] == broadsword || [name] == crystalsword) && [flag] != ethereal && [quality] == normal && [level] >= 26 && [level] <= 40 # ([sockets] == 0 || [sockets] == 4) # [maxquantity] == 1");
    } else {
      // Have Thul and Amn before looking for base
      if (me.getItem(sdk.items.runes.Thul) && me.getItem(sdk.items.runes.Amn)) {
        NTIP.addLine("([name] == broadsword || [name] == crystalsword) && [flag] != ethereal && [quality] >= normal && [quality] <= superior # [sockets] == 4 # [maxquantity] == 1");
      }
    }
  
    Config.Recipes.push([Recipe.Socket.Weapon, "crystalsword", Roll.NonEth]);
    Config.Recipes.push([Recipe.Socket.Weapon, "broadsword", Roll.NonEth]);
  } else {
    if (!me.barbarian) {
      NTIP.addLine("([name] == broadsword || [name] == crystalsword) && [flag] != ethereal && [quality] >= normal && [quality] <= superior # [sockets] == 4 # [maxquantity] == 1");
    } else {
      !me.getItem(sdk.items.runes.Amn) && Config.Recipes.push([Recipe.Rune, "Thul Rune"]);
      // Have Thul and Amn before looking for base
      if (me.getItem(sdk.items.runes.Thul) && me.getItem(sdk.items.runes.Amn)) {
        NTIP.addLine("([name] == broadsword || [name] == crystalsword) && [flag] != ethereal && [quality] >= normal && [quality] <= superior # [sockets] == 4 # [maxquantity] == 1");
      }
    }
  }

  Config.Runewords.push([Runeword.Spirit, "crystalsword"]);
  Config.Runewords.push([Runeword.Spirit, "broadsword"]);

  Config.KeepRunewords.push("[type] == sword # [fcr] >= 25 && [maxmana] >= 89");

  // everything it gives in a weapon, including the runes
  require("../../Modules/RunewordPreview").setStats(Runeword.Spirit, "Weapon", [
    { stat: sdk.stats.FHR, min: 55, max: 55 },
    { stat: sdk.stats.MaxMana, min: 89, max: 112 },
    { stat: sdk.stats.ArmorClassVsMissile, min: 250, max: 250 },
    { stat: sdk.stats.Vitality, min: 22, max: 22 },
    { stat: sdk.stats.FCR, min: 25, max: 35 },
    { stat: sdk.stats.AbsorbMagic, min: 3, max: 8 },
    { stat: sdk.stats.AllSkills, min: 2, max: 2 },
    { stat: sdk.stats.PoisonMinDamage, min: 154, max: 154 },
    { stat: sdk.stats.PoisonMaxDamage, min: 154, max: 154 },
    { stat: sdk.stats.PoisonLength, min: 125, max: 125 },
    { stat: sdk.stats.ColdMinDamage, min: 3, max: 3 },
    { stat: sdk.stats.ColdMaxDamage, min: 14, max: 14 },
    { stat: sdk.stats.ColdLength, min: 75, max: 75 },
    { stat: sdk.stats.LightMinDamage, min: 1, max: 1 },
    { stat: sdk.stats.LightMaxDamage, min: 50, max: 50 },
    { stat: sdk.stats.LifeLeech, min: 7, max: 7 },
  ]);
})();
