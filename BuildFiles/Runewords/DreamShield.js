(function () {
  const DreamShield = [
    "[name] == IoRune # # [maxquantity] == 1",
    "[name] == JahRune",
    "[name] == PulRune",
    "[name] == sacredtarge && [flag] != ethereal && [quality] >= normal && [quality] <= superior # [fireresist] >= 45 && [sockets] == 3 # [maxquantity] == 1",
  ];
  NTIP.buildList(DreamShield);

  /** @type {GetOwnedSettings} */
  const wanted = {
    classid: sdk.items.SacredTarge,
    mode: sdk.items.mode.inStorage,
    sockets: 3,
    /** @param {ItemUnit} item */
    cb: function (item) {
      return item.isBaseType;
    }
  };

  if (!me.getOwned(wanted).length) {
    NTIP.addLine("[name] == sacredtarge && [flag] != ethereal && [quality] == normal # [fireresist] >= 45 && [sockets] == 0 # [maxquantity] == 1");
  }

  Config.Recipes.push([Recipe.Socket.Shield, "sacredtarge", Roll.NonEth]);
  Config.Runewords.push([Runeword.Dream, "sacredtarge", Roll.NonEth, 100]);
  Config.KeepRunewords.push("[type] == auricshields # [holyshockaura] >= 15");

  // everything it gives in a shield, including the runes
  require("../../Modules/RunewordPreview").setStats(Runeword.Dream, "Shield", [
    { stat: sdk.stats.Defense, min: 150, max: 220 },
    { stat: sdk.stats.SkillWhenStruck, skill: sdk.skills.Confuse, level: 15, min: 10, max: 10 },
    { stat: sdk.stats.PerLevelMana, min: 5 * 256, max: 5 * 256 },
    { stat: sdk.stats.FireResist, min: 5, max: 20 },
    { stat: sdk.stats.LightResist, min: 5, max: 20 },
    { stat: sdk.stats.ColdResist, min: 5, max: 20 },
    { stat: sdk.stats.PoisonResist, min: 5, max: 20 },
    { stat: sdk.stats.FHR, min: 20, max: 30 },
    { stat: sdk.stats.SkillOnAura, skill: sdk.skills.HolyShock, min: 15, max: 15 },
    { stat: sdk.stats.MagicBonus, min: 12, max: 25 },
    { stat: sdk.stats.Vitality, min: 10, max: 10 },
    { stat: sdk.stats.MaxHp, min: 50, max: 50 },
    { stat: sdk.stats.ArmorPercent, min: 30, max: 30 },
  ]);
})();
