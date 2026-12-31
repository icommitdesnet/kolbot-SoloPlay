(function () {
  if (!me.checkItem({ name: sdk.locale.items.Smoke }).have && !me.hell) {
    // Cube to Lum Rune
    const needLum = function () {
      return !me.getItem(sdk.items.runes.Lum);
    };
    Config.Recipes.push([Recipe.Rune, "Io Rune", { condition: needLum }]);

    const smokeRunes = [
      "[name] == NefRune # # [maxquantity] == 1",
      "[name] == LumRune # # [maxquantity] == 1",
    ];
    NTIP.buildList(smokeRunes);
  }

  // Have Lum rune before looking for base
  if (me.getItem(sdk.items.runes.Lum)) {
    NTIP.addLine(
      // nip
      "[name] in (demonhidearmor, duskshroud, ghostarmor, lightplate, mageplate, serpentskinarmor, trellisedarmor, wyrmhide) && [flag] != ethereal && [quality] >= normal && [quality] <= superior # [sockets] == 2 && [itemmaxdurabilitypercent] == 0 # [mq] == 1"
    );
  }

  Config.Runewords.push([Runeword.Smoke, "demonhidearmor"]);
  Config.Runewords.push([Runeword.Smoke, "duskshroud"]);
  Config.Runewords.push([Runeword.Smoke, "ghostarmor"]);
  Config.Runewords.push([Runeword.Smoke, "lightplate"]);
  Config.Runewords.push([Runeword.Smoke, "mageplate"]);
  Config.Runewords.push([Runeword.Smoke, "serpentskinarmor"]);
  Config.Runewords.push([Runeword.Smoke, "trellisedarmor"]);
  Config.Runewords.push([Runeword.Smoke, "wyrmhide"]);

  Config.KeepRunewords.push("[type] == armor # [fireresist] == 50");

  // everything it gives in an armor, including the runes
  require("../../Modules/RunewordPreview").setStats(Runeword.Smoke, "Armor", [
    { stat: sdk.stats.ArmorClassVsMissile, min: 280, max: 280 },
    { stat: sdk.stats.ArmorPercent, min: 75, max: 75 },
    { stat: sdk.stats.FireResist, min: 50, max: 50 },
    { stat: sdk.stats.LightResist, min: 50, max: 50 },
    { stat: sdk.stats.ColdResist, min: 50, max: 50 },
    { stat: sdk.stats.PoisonResist, min: 50, max: 50 },
    { stat: sdk.stats.FHR, min: 20, max: 20 },
    { stat: sdk.stats.LightRadius, min: -1, max: -1 },
    { stat: sdk.stats.ChargedSkill, skill: sdk.skills.Weaken, level: 6, min: 18, max: 18 },
    { stat: sdk.stats.Energy, min: 10, max: 10 },
  ]);
})();
