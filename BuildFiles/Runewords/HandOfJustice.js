(function () {
  const HoJ = [
    "[name] == SurRune",
    "[name] == ChamRune",
    "[name] == AmnRune # # [maxquantity] == 1",
    "[name] == LoRune",
    "[name] == phaseblade && [quality] >= normal && [quality] <= superior # [sockets] == 4 # [maxquantity] == 1",
  ];
  NTIP.buildList(HoJ);

  let _haveHoJ = false;
  const haveHoJ = function () {
    if (_haveHoJ) {
      return true;
    }
    _haveHoJ = me.checkItem({ name: sdk.locale.items.HandofJustice }).have;
    return _haveHoJ;
  };

  // Cube to Lo rune
  const needLo = function () {
    if (haveHoJ()) {
      // If we have Hand of Justice, we do not need Lo rune
      return false;
    }
    return !me.getItem(sdk.items.runes.Lo);
  };
  if (!me.getItem(sdk.items.runes.Lo)) {
    Config.Recipes.push([Recipe.Rune, "Ist Rune", { condition: needLo }]);
    Config.Recipes.push([Recipe.Rune, "Gul Rune", { condition: needLo }]);
    Config.Recipes.push([Recipe.Rune, "Vex Rune", { condition: needLo }]);
    Config.Recipes.push([Recipe.Rune, "Ohm Rune", { condition: needLo }]);

    if (me.checkItem({ name: sdk.locale.items.CalltoArms }).have) {
      Config.Recipes.push([Recipe.Rune, "Lo Rune", { condition: needLo }]);
    }
  }

  // Cube to Cham rune
  const needCham = function () {
    if (haveHoJ()) {
      // If we have Hand of Justice, we do not need Cham rune
      return false;
    }
    return !me.getItem(sdk.items.runes.Cham);
  };
  if (!me.getItem(sdk.items.runes.Cham)) {
    Config.Recipes.push([Recipe.Rune, "Jah Rune", { condition: needCham }]);
    Config.Recipes.push([Recipe.Rune, "Cham Rune", { condition: needCham }]);
  }

  Config.Runewords.push([Runeword.HandofJustice, "phaseblade", Roll.NonEth, 99]);
  Config.KeepRunewords.push("[type] == sword # [holyfireaura] >= 16");

  // everything it gives in a weapon, including the runes
  require("../../Modules/RunewordPreview").setStats(Runeword.HandofJustice, "Weapon", [
    { stat: sdk.stats.IAS, min: 33, max: 33 },
    { stat: sdk.stats.EnhancedDamage, min: 280, max: 330 },
    { stat: sdk.stats.SkillOnAura, skill: sdk.skills.HolyFire, min: 16, max: 16 },
    { stat: sdk.stats.SkillOnLevelUp, skill: sdk.skills.Blaze, level: 36, min: 100, max: 100 },
    { stat: sdk.stats.SkillOnDeath, skill: sdk.skills.Meteor, level: 48, min: 100, max: 100 },
    { stat: sdk.stats.IgnoreTargetDefense, min: 1, max: 1 },
    { stat: sdk.stats.PassiveFirePierce, min: 20, max: 20 },
    { stat: sdk.stats.Stupidity, min: 1, max: 1 },
    { stat: sdk.stats.Freeze, min: 3, max: 3 },
    { stat: sdk.stats.LifeLeech, min: 7, max: 7 },
    { stat: sdk.stats.DeadlyStrike, min: 20, max: 20 },
  ]);
})();
