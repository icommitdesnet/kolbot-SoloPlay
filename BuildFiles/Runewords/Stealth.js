(function () {
  if (!me.checkItem({ name: sdk.locale.items.Stealth }).have && me.normal) {
    const stealthRunes = [
      "[name] == TalRune # # [maxquantity] == 1",
      "[name] == EthRune # # [maxquantity] == 1",
    ];
    NTIP.buildList(stealthRunes);
  }

  const stealthArmor = [
    "!me.hell && ([name] == studdedleather || [name] == lightplate) && [flag] != ethereal && [quality] >= normal && [quality] <= superior # [sockets] == 2 # [maxquantity] == 1",
    "([name] == ghostarmor || [name] == serpentskinarmor || [name] == mageplate) && [flag] != ethereal && [quality] >= normal && [quality] <= superior # [sockets] == 2 # [maxquantity] == 1",
  ];
  NTIP.buildList(stealthArmor);

  if (me.equipped.get(sdk.body.Armor).tier < 200) {
    NTIP.addLine("[name] == breastplate && [flag] != ethereal && [quality] >= normal && [quality] <= superior # [sockets] == 2 # [maxquantity] == 1");
  }

  Config.Runewords.push([Runeword.Stealth, "mageplate"]);
  Config.Runewords.push([Runeword.Stealth, "serpentskinarmor"]);
  Config.Runewords.push([Runeword.Stealth, "ghostarmor"]);
  Config.Runewords.push([Runeword.Stealth, "lightplate"]);
  Config.Runewords.push([Runeword.Stealth, "breastplate"]);
  Config.Runewords.push([Runeword.Stealth, "studdedleather"]);

  Config.KeepRunewords.push("[type] == armor # [frw] == 25");

  // everything it gives in an armor, including the runes
  require("../../Modules/RunewordPreview").setStats(Runeword.Stealth, "Armor", [
    { stat: sdk.stats.MagicDamageReduction, min: 3, max: 3 },
    { stat: sdk.stats.Dexterity, min: 6, max: 6 },
    { stat: sdk.stats.MaxStamina, min: 15, max: 15 },
    { stat: sdk.stats.FRW, min: 25, max: 25 },
    { stat: sdk.stats.FCR, min: 25, max: 25 },
    { stat: sdk.stats.FHR, min: 25, max: 25 },
    { stat: sdk.stats.PoisonResist, min: 30, max: 30 },
    { stat: sdk.stats.ManaRecoveryBonus, min: 15, max: 15 },
  ]);
})();
