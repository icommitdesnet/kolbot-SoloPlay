(function () {
  const Bone = [
    "[name] == UmRune # # [maxquantity] == 2",
    "[name] == SolRune # # [maxquantity] == 1",
  ];
  NTIP.buildList(Bone);

  // Cube to Um Rune
  const needUms = function () {
    return me.getOwned({ classid: sdk.items.runes.Um }).length < 2;
  };
  Config.Recipes.push([Recipe.Rune, "Fal Rune", { condition: needUms }]);
  Config.Recipes.push([Recipe.Rune, "Lem Rune", { condition: needUms }]);
  Config.Recipes.push([Recipe.Rune, "Pul Rune", { condition: needUms }]);
  Config.Recipes.push([Recipe.Rune, "Um Rune", { condition: needUms }]);

  // Have Um rune before looking for base
  if (me.getItem(sdk.items.runes.Um)) {
    NTIP.addLine(
      "([name] == demonhidearmor || [name] == duskshroud || [name] == ghostarmor || [name] == lightplate || [name] == mageplate || [name] == serpentskinarmor || [name] == trellisedarmor || [name] == wyrmhide) && [flag] != ethereal && [quality] >= normal && [quality] <= superior # [sockets] == 2 # [maxquantity] == 1"
    );
  }

  Config.Runewords.push([Runeword.Bone, "demonhidearmor"]);
  Config.Runewords.push([Runeword.Bone, "duskshroud"]);
  Config.Runewords.push([Runeword.Bone, "ghostarmor"]);
  Config.Runewords.push([Runeword.Bone, "lightplate"]);
  Config.Runewords.push([Runeword.Bone, "mageplate"]);
  Config.Runewords.push([Runeword.Bone, "serpentskinarmor"]);
  Config.Runewords.push([Runeword.Bone, "trellisedarmor"]);
  Config.Runewords.push([Runeword.Bone, "wyrmhide"]);

  Config.KeepRunewords.push("[type] == armor # [fireresist] == 30 && [normaldamagereduction] == 7");

  // everything it gives in an armor, including the runes
  require("../../Modules/RunewordPreview").setStats(Runeword.Bone, "Armor", [
    { stat: sdk.stats.SkillOnHit, skill: sdk.skills.BoneSpear, level: 10, min: 15, max: 15 },
    { stat: sdk.stats.SkillWhenStruck, skill: sdk.skills.BoneArmor, level: 10, min: 15, max: 15 },
    { stat: sdk.stats.AddClassSkills, subid: sdk.player.class.Necromancer, min: 2, max: 2 },
    { stat: sdk.stats.MaxMana, min: 100, max: 150 },
    { stat: sdk.stats.NormalDamageReduction, min: 7, max: 7 },
    { stat: sdk.stats.FireResist, min: 30, max: 30 },
    { stat: sdk.stats.LightResist, min: 30, max: 30 },
    { stat: sdk.stats.ColdResist, min: 30, max: 30 },
    { stat: sdk.stats.PoisonResist, min: 30, max: 30 },
  ]);
})();
