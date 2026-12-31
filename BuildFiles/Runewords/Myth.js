(function () {
  const Myth = [
    "[name] == HelRune # # [maxquantity] == 1",
    "[name] == AmnRune # # [maxquantity] == 1",
    "[name] == NefRune # # [maxquantity] == 1",
  ];
  NTIP.buildList(Myth);

  // Cube to Hel rune
  const needHel = function () {
    return !me.getItem(sdk.items.runes.Hel);
  };
  Config.Recipes.push([Recipe.Rune, "Hel Rune", { condition: needHel }]);

  // Have Hel rune before looking for base
  if (me.getItem(sdk.items.runes.Hel)) {
    NTIP.addLine("([name] == demonhidearmor || [name] == duskshroud || [name] == ghostarmor || [name] == lightplate || [name] == mageplate || [name] == serpentskinarmor || [name] == trellisedarmor || [name] == wyrmhide) && [flag] != ethereal && [quality] >= normal && [quality] <= superior # [sockets] == 3 # [maxquantity] == 1");
  }

  // Have Hel rune and currently equipped armor is low tier
  if (me.getItem(sdk.items.runes.Hel) && me.equipped.get(sdk.body.Armor).tier < 200) {
    NTIP.addLine("[name] == breastplate && [flag] != ethereal && [quality] >= normal && [quality] <= superior # [sockets] == 3 # [maxquantity] == 1");
  }

  Config.Runewords.push([Runeword.Myth, "breastplate"]);
  Config.Runewords.push([Runeword.Myth, "demonhidearmor"]);
  Config.Runewords.push([Runeword.Myth, "duskshroud"]);
  Config.Runewords.push([Runeword.Myth, "ghostarmor"]);
  Config.Runewords.push([Runeword.Myth, "lightplate"]);
  Config.Runewords.push([Runeword.Myth, "mageplate"]);
  Config.Runewords.push([Runeword.Myth, "serpentskinarmor"]);
  Config.Runewords.push([Runeword.Myth, "trellisedarmor"]);
  Config.Runewords.push([Runeword.Myth, "wyrmhide"]);

  Config.KeepRunewords.push("[type] == armor # [barbarianskills] == 2");

  // everything it gives in an armor, including the runes
  require("../../Modules/RunewordPreview").setStats(Runeword.Myth, "Armor", [
    { stat: sdk.stats.SkillOnHit, skill: sdk.skills.Taunt, level: 1, min: 10, max: 10 },
    { stat: sdk.stats.SkillWhenStruck, skill: sdk.skills.Howl, level: 1, min: 3, max: 3 },
    { stat: sdk.stats.AddClassSkills, subid: sdk.player.class.Barbarian, min: 2, max: 2 },
    { stat: sdk.stats.HpRegen, min: 10, max: 10 },
    { stat: sdk.stats.ReqPercent, min: -15, max: -15 },
    { stat: sdk.stats.AttackerTakesDamage, min: 14, max: 14 },
    { stat: sdk.stats.ArmorClassVsMissile, min: 30, max: 30 },
  ]);
})();
