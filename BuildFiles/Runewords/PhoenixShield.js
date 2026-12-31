(function () {
  const PhoenixRunes = [
    "[name] == VexRune",
    "[name] == LoRune",
    "[name] == JahRune",
    "[name] == monarch && [flag] != ethereal && [quality] >= normal && [quality] <= superior # [sockets] == 4 # [maxquantity] == 1"
  ];
  NTIP.buildList(PhoenixRunes);

  /** @type {GetOwnedSettings} */
  const wanted = {
    classid: sdk.items.Monarch,
    mode: sdk.items.mode.inStorage,
    sockets: 4,
    /** @param {ItemUnit} item */
    cb: function (item) {
      return item.isBaseType;
    }
  };

  // Cube to vex and Keep cubing to Jah rune
  if (!me.getItem(sdk.items.runes.Jah)) {
    if (me.getOwned({ classid: sdk.items.runes.Vex }).length < 2) {
      Config.Recipes.push([Recipe.Rune, "Ist Rune"]);
      Config.Recipes.push([Recipe.Rune, "Gul Rune"]);
      Config.Recipes.push([Recipe.Rune, "Vex Rune"]);
    }
    if (me.getOwned({ classid: sdk.items.runes.Vex }).length > 1 && !me.getItem(sdk.items.runes.Jah)) {
      Config.Recipes.push([Recipe.Rune, "Ohm Rune"]);
    }
  }
  // Cube to Lo and Keep cubing to Jah rune
  if (me.getOwned({ classid: sdk.items.runes.Lo }).length > 1
    && me.checkItem({ name: sdk.locale.items.HeartoftheOak }).have) {
    if (!me.getItem(sdk.items.runes.Jah)) {
      Config.Recipes.push([Recipe.Rune, "Ohm Rune"]);
      Config.Recipes.push([Recipe.Rune, "Lo Rune"]);
    }
    !me.getItem(sdk.items.runes.Jah) && Config.Recipes.push([Recipe.Rune, "Sur Rune"]);
  }
  // Cube to Jah rune
  if (me.checkItem({ name: sdk.locale.items.Enigma }).have
    && !me.getItem(sdk.items.runes.Jah)) {
    Config.Recipes.push([Recipe.Rune, "Sur Rune"]);
    Config.Recipes.push([Recipe.Rune, "Ber Rune"]);
    Config.Recipes.push([Recipe.Rune, "Jah Rune"]);
  }

  if (!me.getOwned(wanted).length) {
    NTIP.addLine("[name] == monarch && [flag] != ethereal && [quality] == normal # [sockets] == 0 # [maxquantity] == 1");
  }

  Config.Recipes.push([Recipe.Socket.Shield, "monarch", Roll.NonEth]);
  Config.Runewords.push([Runeword.Phoenix, "monarch"]);

  Config.KeepRunewords.push("[type] == shield # [passivefirepierce] >= 28");

  // everything it gives in a shield, including the runes
  require("../../Modules/RunewordPreview").setStats(Runeword.Phoenix, "Shield", [
    { stat: sdk.stats.EnhancedDamage, min: 350, max: 400 },
    { stat: sdk.stats.ArmorClassVsMissile, min: 350, max: 400 },
    { stat: sdk.stats.SkillOnHit, skill: sdk.skills.Firestorm, level: 22, min: 40, max: 40 },
    { stat: sdk.stats.SkillOnLevelUp, skill: sdk.skills.Blaze, level: 40, min: 100, max: 100 },
    { stat: sdk.stats.PassiveFirePierce, min: 28, max: 28 },
    { stat: sdk.stats.SkillOnAura, skill: sdk.skills.Redemption, min: 10, max: 15 },
    { stat: sdk.stats.AbsorbFire, min: 15, max: 21 },
    { stat: sdk.stats.MaxFireResist, min: 10, max: 10 },
    { stat: sdk.stats.MaxLightResist, min: 5, max: 5 },
    { stat: sdk.stats.MaxHp, min: 50, max: 50 },
  ]);
})();
