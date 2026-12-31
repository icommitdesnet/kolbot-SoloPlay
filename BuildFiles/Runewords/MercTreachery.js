(function () {
  const treach = [
    "[name] == ShaelRune # # [maxquantity] == 1",
    "[name] == ThulRune # # [maxquantity] == 1",
    "[name] == LemRune # # [maxquantity] == 1",
  ];
  NTIP.buildList(treach);
  
  const MercTreachery = [
    "([name] == breastplate || [name] == mageplate || [name] == hellforgeplate || [name] == krakenshell || [name] == archonplate || [name] == balrogskin || [name] == boneweave || [name] == greathauberk || [name] == loricatedmail || [name] == diamondmail || [name] == wirefleece || [name] == scarabhusk || [name] == wyrmhide || [name] == duskshroud) && [quality] >= normal && [quality] <= superior # [sockets] == 3 # [maxquantity] == 1",
    "!me.normal && ([name] == hellforgeplate || [name] == krakenshell || [name] == archonplate || [name] == balrogskin || [name] == boneweave || [name] == greathauberk || [name] == loricatedmail || [name] == diamondmail || [name] == wirefleece || [name] == scarabhusk || [name] == wyrmhide || [name] == duskshroud) && [quality] == normal && [flag] == ethereal # [sockets] == 0 # [maxquantity] == 1",
  ];

  // Have Shael and Lem before looking for base
  if (me.getItem(sdk.items.runes.Shael) && me.getItem(sdk.items.runes.Lem)) {
    NTIP.buildList(MercTreachery);
  }

  Config.Recipes.push([Recipe.Socket.Armor, "hellforgeplate"]);
  Config.Recipes.push([Recipe.Socket.Armor, "krakenshell"]);
  Config.Recipes.push([Recipe.Socket.Armor, "archonplate"]);
  Config.Recipes.push([Recipe.Socket.Armor, "balrogskin"]);
  Config.Recipes.push([Recipe.Socket.Armor, "boneweave"]);
  Config.Recipes.push([Recipe.Socket.Armor, "greathauberk"]);
  Config.Recipes.push([Recipe.Socket.Armor, "loricatedmail"]);
  Config.Recipes.push([Recipe.Socket.Armor, "diamondmail"]);
  Config.Recipes.push([Recipe.Socket.Armor, "wirefleece"]);
  Config.Recipes.push([Recipe.Socket.Armor, "scarabhusk"]);
  Config.Recipes.push([Recipe.Socket.Armor, "wyrmhide"]);
  Config.Recipes.push([Recipe.Socket.Armor, "duskshroud"]);

  Config.Runewords.push([Runeword.Treachery, "breastplate"]);
  Config.Runewords.push([Runeword.Treachery, "mageplate"]);
  Config.Runewords.push([Runeword.Treachery, "hellforgeplate"]);
  Config.Runewords.push([Runeword.Treachery, "krakenshell"]);
  Config.Runewords.push([Runeword.Treachery, "archonplate"]);
  Config.Runewords.push([Runeword.Treachery, "balrogskin"]);
  Config.Runewords.push([Runeword.Treachery, "boneweave"]);
  Config.Runewords.push([Runeword.Treachery, "greathauberk"]);
  Config.Runewords.push([Runeword.Treachery, "loricatedmail"]);
  Config.Runewords.push([Runeword.Treachery, "diamondmail"]);
  Config.Runewords.push([Runeword.Treachery, "wirefleece"]);
  Config.Runewords.push([Runeword.Treachery, "scarabhusk"]);
  Config.Runewords.push([Runeword.Treachery, "wyrmhide"]);
  Config.Runewords.push([Runeword.Treachery, "duskshroud"]);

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
