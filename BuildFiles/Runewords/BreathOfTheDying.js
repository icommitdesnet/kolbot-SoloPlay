(function () {
  const BoTD = [
    "[name] == VexRune",
    "me.diff == 2 && [name] == HelRune # # [maxquantity] == 1",
    "[name] == ElRune # # [maxquantity] == 1",
    "[name] == EldRune # # [maxquantity] == 1",
    "[name] == ZodRune",
    "me.diff == 2 && [name] == EthRune # # [maxquantity] == 1",
    "[name] == colossusblade && [flag] == ethereal && [quality] >= normal && [quality] <= superior # [sockets] == 6 # [maxquantity] == 1",
  ];
  NTIP.buildList(BoTD);

  /** @type {GetOwnedSettings} */
  const wanted = {
    classid: sdk.items.ColossusBlade,
    mode: sdk.items.mode.inStorage,
    sockets: 6,
    ethereal: true,
    /** @param {ItemUnit} item */
    cb: function (item) {
      return item.isBaseType;
    }
  };

  const needVex = function () {
    return !me.getItem(sdk.items.runes.Vex);
  };
  if (!me.getItem(sdk.items.runes.Vex)) {
    Config.Recipes.push([Recipe.Rune, "Ist Rune", { condition: needVex }]);
    Config.Recipes.push([Recipe.Rune, "Gul Rune", { condition: needVex }]);
    Config.Recipes.push([Recipe.Rune, "Vex Rune", { condition: needVex }]);
  }
  
  const needZod = function () {
    return !me.getItem(sdk.items.runes.Zod);
  };
  if (!me.getItem(sdk.items.runes.Zod)) {
    Config.Recipes.push([Recipe.Rune, "Zod Rune", { condition: needZod }]);
  }

  // Have Zod rune but do not have a base yet
  if (!me.getOwned(wanted).length
    && me.getItem(sdk.items.runes.Zod)) {
    NTIP.addLine("[name] == colossusblade && [flag] == ethereal && [quality] == normal # [sockets] == 0 # [maxquantity] == 1");
  }

  Config.Recipes.push([Recipe.Socket.Weapon, "colossusblade", Roll.Eth]);
  Config.Runewords.push([Runeword.BreathoftheDying, "colossusblade"]);

  Config.KeepRunewords.push("[type] == sword # [ias] >= 60 && [enhanceddamage] >= 350");

  // everything it gives in a weapon, including the runes
  require("../../Modules/RunewordPreview").setStats(Runeword.BreathoftheDying, "Weapon", [
    { stat: sdk.stats.IAS, min: 60, max: 60 },
    { stat: sdk.stats.UndeadDamagePercent, min: 200, max: 200 },
    { stat: sdk.stats.LifeLeech, min: 12, max: 15 },
    { stat: sdk.stats.PreventHeal, min: 1, max: 1 },
    { stat: sdk.stats.SkillOnKill, skill: sdk.skills.PoisonNova, level: 20, min: 50, max: 50 },
    { stat: sdk.stats.EnhancedDamage, min: 350, max: 400 },
    { stat: sdk.stats.Strength, min: 30, max: 30 },
    { stat: sdk.stats.Energy, min: 30, max: 30 },
    { stat: sdk.stats.Dexterity, min: 30, max: 30 },
    { stat: sdk.stats.Vitality, min: 30, max: 30 },
    { stat: sdk.stats.ManaLeech, min: 7, max: 7 },
    { stat: sdk.stats.ReqPercent, min: -20, max: -20 },
    { stat: sdk.stats.LightRadius, min: 1, max: 1 },
    { stat: sdk.stats.ToHit, min: 50, max: 50 },
    { stat: sdk.stats.UndeadtoHit, min: 50, max: 50 },
    { stat: sdk.stats.Indestructible, min: 1, max: 1 },
    { stat: sdk.stats.FractionalTargetAc, min: 25, max: 25 },
  ]);
})();
