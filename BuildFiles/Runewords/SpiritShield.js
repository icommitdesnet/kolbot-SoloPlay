(function () {
  // Druids and paladins wear a second Spirit on swap only once they have Call to Arms. Until then a good shield is
  // enough, more Spirits would just use up runes. Wind and Hammerdin go on until they have their final Spirit.
  if ((me.druid || me.paladin) && !me.checkItem({ name: sdk.locale.items.CalltoArms }).have) {
    const weapon = me.equipped.get(sdk.body.RightArm);
    const shield = me.equipped.get(sdk.body.LeftArm);
    /** @type {Record<string, number>} */
    const finalSpiritTiers = { Wind: 100000, Hammerdin: 110000 };
    const wantedTier = finalSpiritTiers[SetUp.finalBuild] || 1000;

    if (shield.tier >= wantedTier) return;
    // a paladin's next Spirit can be better, he only makes it in a base with more resistances
    if (me.druid && wantedTier === 1000 && shield.prefixnum === sdk.locale.items.Spirit) return;
    // no hand free for a shield, e.g. Wolf with Ribcracker
    if (weapon.twoHanded && weapon.tier >= 100000) return;
  }

  const SpiritRunes = [
    "[name] == TalRune # # [maxquantity] == 1",
    "[name] == ThulRune # # [maxquantity] == 1",
    "[name] == OrtRune # # [maxquantity] == 1",
    "[name] == AmnRune # # [maxquantity] == 1",
  ];
  NTIP.buildList(SpiritRunes);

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

  if (me.paladin) {
    NTIP.addLine("([name] == targe || [name] == rondache || [name] == heraldicshield || [name] == aerinshield || [name] == akarantarge || [name] == akaranrondache || [name] == gildedshield ||[name] == protectorshield || [name] == sacredtarge) && [flag] != ethereal && [quality] >= normal && [quality] <= superior # [fireresist] > 0 && [sockets] == 4");
    NTIP.addLine("([name] == targe || [name] == rondache || [name] == heraldicshield || [name] == aerinshield || [name] == akarantarge || [name] == akaranrondache || [name] == gildedshield ||[name] == protectorshield || [name] == sacredtarge) && [flag] != ethereal && [quality] == normal # [fireresist] > 0 && [sockets] == 0");

    Config.Runewords.push([Runeword.Spirit, "targe"]);
    Config.Runewords.push([Runeword.Spirit, "rondache"]);
    Config.Runewords.push([Runeword.Spirit, "heraldicshield"]);
    Config.Runewords.push([Runeword.Spirit, "aerinshield"]);
    Config.Runewords.push([Runeword.Spirit, "akarantarge"]);
    Config.Runewords.push([Runeword.Spirit, "akaranrondache"]);
    Config.Runewords.push([Runeword.Spirit, "protectorshield"]);
    Config.Runewords.push([Runeword.Spirit, "gildedshield"]);
    Config.Runewords.push([Runeword.Spirit, "sacredtarge"]);

    Config.Recipes.push([Recipe.Socket.Shield, "targe"]);
    Config.Recipes.push([Recipe.Socket.Shield, "rondache"]);
    Config.Recipes.push([Recipe.Socket.Shield, "heraldicshield"]);
    Config.Recipes.push([Recipe.Socket.Shield, "aerinshield"]);
    Config.Recipes.push([Recipe.Socket.Shield, "akarantarge"]);
    Config.Recipes.push([Recipe.Socket.Shield, "akaranrondache"]);
    Config.Recipes.push([Recipe.Socket.Shield, "protectorshield"]);
    Config.Recipes.push([Recipe.Socket.Shield, "gildedshield"]);
    Config.Recipes.push([Recipe.Socket.Shield, "sacredtarge"]);

    Config.KeepRunewords.push("[type] == auricshields # [fcr] >= 25 && [maxmana] >= 89");
  } else {
    NTIP.addLine("[name] == monarch && [flag] != ethereal && [quality] >= normal && [quality] <= superior # [sockets] == 4 # [maxquantity] == 1");

    if (!me.getOwned(wanted).length) {
      NTIP.addLine("[name] == monarch && [flag] != ethereal && [quality] == normal # [sockets] == 0 # [maxquantity] == 1");
    }

    Config.Recipes.push([Recipe.Socket.Shield, "monarch", Roll.NonEth]);
    Config.Runewords.push([Runeword.Spirit, "monarch"]);
  }

  Config.KeepRunewords.push("[type] == shield # [fcr] >= 25 && [maxmana] >= 89");

  // everything it gives in a shield, including the runes
  require("../../Modules/RunewordPreview").setStats(Runeword.Spirit, "Shield", [
    { stat: sdk.stats.FHR, min: 55, max: 55 },
    { stat: sdk.stats.MaxMana, min: 89, max: 112 },
    { stat: sdk.stats.ArmorClassVsMissile, min: 250, max: 250 },
    { stat: sdk.stats.Vitality, min: 22, max: 22 },
    { stat: sdk.stats.FCR, min: 25, max: 35 },
    { stat: sdk.stats.AbsorbMagic, min: 3, max: 8 },
    { stat: sdk.stats.AllSkills, min: 2, max: 2 },
    { stat: sdk.stats.PoisonResist, min: 35, max: 35 },
    { stat: sdk.stats.ColdResist, min: 35, max: 35 },
    { stat: sdk.stats.LightResist, min: 35, max: 35 },
    { stat: sdk.stats.AttackerTakesDamage, min: 14, max: 14 },
  ]);
})();
