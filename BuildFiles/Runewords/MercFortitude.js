(function () {
  const fort = [
    "[name] == ElRune # # [maxquantity] == 1",
    "[name] == SolRune # # [maxquantity] == 1",
    "[name] == DolRune # # [maxquantity] == 1",
    "[name] == LoRune",
    "([name] == hellforgeplate || [name] == krakenshell || [name] == archonplate || [name] == balrogskin || [name] == boneweave || [name] == greathauberk || [name] == loricatedmail || [name] == diamondmail || [name] == wirefleece || [name] == scarabhusk || [name] == wyrmhide || [name] == duskshroud) && [quality] == normal && [flag] == ethereal # [Defense] >= 1000 && [sockets] == 4 # [maxquantity] == 1",
    "([name] == hellforgeplate || [name] == krakenshell || [name] == archonplate || [name] == balrogskin || [name] == boneweave || [name] == greathauberk || [name] == loricatedmail || [name] == diamondmail || [name] == wirefleece || [name] == scarabhusk || [name] == wyrmhide || [name] == duskshroud) && [quality] == normal && [flag] == ethereal # [Defense] >= 700 && [sockets] == 0 # [maxquantity] == 1",
  ];

  if (["Zealer", "Smiter", "Frenzy", "Whirlwind", "Uberconc", "Wolf"].includes(SetUp.finalBuild)) {
  // Make Grief first, if using it for final build
    if (me.checkItem({ name: sdk.locale.items.Grief, itemtype: sdk.items.type.Sword }).have) {
      NTIP.buildList(fort);
    }
  } else if (["Blova", "Lightning"].includes(SetUp.currentBuild)) {
  // Make Chains of Honor first for Blova/Lightning, or already have ber so Lo isn't needed for cubing
    if (me.checkItem({ name: sdk.locale.items.ChainsofHonor }).have || me.getItem(sdk.items.runes.Ber)) {
      NTIP.buildList(fort);
    }
  } else {
    NTIP.buildList(fort);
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

  Config.Runewords.push([Runeword.Fortitude, "hellforgeplate"]);
  Config.Runewords.push([Runeword.Fortitude, "krakenshell"]);
  Config.Runewords.push([Runeword.Fortitude, "archonplate"]);
  Config.Runewords.push([Runeword.Fortitude, "balrogskin"]);
  Config.Runewords.push([Runeword.Fortitude, "boneweave"]);
  Config.Runewords.push([Runeword.Fortitude, "greathauberk"]);
  Config.Runewords.push([Runeword.Fortitude, "loricatedmail"]);
  Config.Runewords.push([Runeword.Fortitude, "diamondmail"]);
  Config.Runewords.push([Runeword.Fortitude, "wirefleece"]);
  Config.Runewords.push([Runeword.Fortitude, "scarabhusk"]);
  Config.Runewords.push([Runeword.Fortitude, "wyrmhide"]);
  Config.Runewords.push([Runeword.Fortitude, "duskshroud"]);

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
