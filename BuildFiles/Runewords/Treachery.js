(function () {
  const treach = [
    // nip
    "[name] == ShaelRune # # [maxquantity] == 1",
    "[name] == ThulRune # # [maxquantity] == 1",
    "[name] == LemRune # # [maxquantity] == 1",
  ];
  NTIP.buildList(treach);

  // Cube to Lem rune
  const needLem = function () {
    return !me.getItem(sdk.items.runes.Lem);
  };
  if (!me.getItem(sdk.items.runes.Lem)) {
    Config.Recipes.push([Recipe.Rune, "Lum Rune", { condition: needLem }]);
    Config.Recipes.push([Recipe.Rune, "Ko Rune", { condition: needLem }]);
    Config.Recipes.push([Recipe.Rune, "Fal Rune", { condition: needLem }]);
    Config.Recipes.push([Recipe.Rune, "Lem Rune", { condition: needLem }]);
  }

  // Have Shael and Lem before looking for base
  if (me.getItem(sdk.items.runes.Lem)) {
    NTIP.addLine(
      // nip
      "[name] in (demonhidearmor, duskshroud, ghostarmor, lightplate, mageplate, serpentskinarmor, trellisedarmor, wyrmhide) && [flag] != ethereal && [quality] >= normal && [quality] <= superior # [sockets] == 3 && [itemmaxdurabilitypercent] == 0 # [mq] == 1"
    );
  }

  Config.Runewords.push([Runeword.Treachery, "demonhidearmor", Roll.NonEth, 98]);
  Config.Runewords.push([Runeword.Treachery, "duskshroud", Roll.NonEth, 98]);
  Config.Runewords.push([Runeword.Treachery, "ghostarmor", Roll.NonEth, 98]);
  Config.Runewords.push([Runeword.Treachery, "lightplate", Roll.NonEth, 98]);
  Config.Runewords.push([Runeword.Treachery, "mageplate", Roll.NonEth, 98]);
  Config.Runewords.push([Runeword.Treachery, "serpentskinarmor", Roll.NonEth, 98]);
  Config.Runewords.push([Runeword.Treachery, "trellisedarmor", Roll.NonEth, 98]);
  Config.Runewords.push([Runeword.Treachery, "wyrmhide", Roll.NonEth, 98]);

  Config.KeepRunewords.push("[type] == armor # [ias] == 45 && [coldresist] == 30");

  // everything it gives in an armor, including the runes
  require("../../Modules/RunewordPreview").setStats(Runeword.Treachery, "Armor", [
    { stat: sdk.stats.SkillOnHit, skill: sdk.skills.Venom, level: 15, min: 25, max: 25 },
    { stat: sdk.stats.SkillWhenStruck, skill: sdk.skills.Fade, level: 15, min: 5, max: 5 },
    { stat: sdk.stats.AddClassSkills, subid: sdk.player.class.Assassin, min: 2, max: 2 },
    { stat: sdk.stats.IAS, min: 45, max: 45 },
    { stat: sdk.stats.FHR, min: 20, max: 20 },
    { stat: sdk.stats.ColdResist, min: 30, max: 30 },
    { stat: sdk.stats.GoldBonus, min: 50, max: 50 },
  ]);
})();
