(function () {
  const Exile = [
    "[name] == VexRune",
    "[name] == OhmRune",
    "[name] == IstRune",
    "[name] == DolRune # # [maxquantity] == 1",
    "[name] == sacredtarge && [quality] >= normal && [quality] <= superior # [fireresist] >= 30 && [sockets] == 4 # [maxquantity] == 1",
  ];
  NTIP.buildList(Exile);

  const wanted = {
    classid: sdk.items.SacredTarge,
    mode: sdk.items.mode.inStorage,
    sockets: 4,
    /** @param {ItemUnit} item */
    cb: function (item) {
      return item.isBaseType;
    }
  };

  if (!me.getOwned(wanted).length) {
    NTIP.addLine("[name] == sacredtarge && [quality] == normal && [flag] == ethereal # [fireresist] >= 30 && [sockets] == 0 # [maxquantity] == 1");
  }

  Config.Recipes.push([Recipe.Socket.Shield, "sacredtarge"]);
  Config.Runewords.push([Runeword.Exile, "sacredtarge"]);
  Config.KeepRunewords.push("[type] == auricshields # [defianceaura] >= 13");

  // everything it gives in a shield, including the runes
  require("../../Modules/RunewordPreview").setStats(Runeword.Exile, "Shield", [
    { stat: sdk.stats.FBR, min: 30, max: 30 },
    { stat: sdk.stats.Freeze, min: 1, max: 1 },
    { stat: sdk.stats.ArmorPercent, min: 220, max: 260 },
    { stat: sdk.stats.SkillOnAura, skill: sdk.skills.Defiance, min: 13, max: 16 },
    { stat: sdk.stats.AddSkillTab, subid: sdk.skills.tabs.Offensive, min: 2, max: 2 },
    { stat: sdk.stats.SkillOnHit, skill: sdk.skills.LifeTap, level: 5, min: 15, max: 15 },
    { stat: sdk.stats.ReplenishDurability, min: 25, max: 25 },
    { stat: sdk.stats.MaxFireResist, min: 5, max: 5 },
    { stat: sdk.stats.MaxColdResist, min: 5, max: 5 },
    { stat: sdk.stats.MagicBonus, min: 25, max: 25 },
    { stat: sdk.stats.HpRegen, min: 7, max: 7 },
  ]);
})();
