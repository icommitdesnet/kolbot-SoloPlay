# Sharing is Caring: Verhalten im Spiel

SoloPlay-Bots, die gleichzeitig laufen, geben einander Items, die der Finder selbst nicht braucht und die einem anderen Build helfen. Es ist ein Verschenken, kein Tauschhandel: Niemand muss etwas zurückgeben.

Beschrieben ist der Modus `"on"` mit den Standardwerten. Die Übergabe auf einem echten Realm ist noch nicht getestet (Stand 28.12.2026).

## Wer teilt mit wem

- Nur Realm-Charaktere, kein Einzelspieler.
- Gleicher Realm und gleiche Einstellung bei Ladder, Hardcore und Expansion.
- Alle Bots laufen auf demselben Rechner bzw. im selben Container.
- Wer 24 Stunden nicht gespielt hat, wird ignoriert.

## Was geteilt wird

Der Empfänger bekommt ein Item aus einem von zwei Gründen:

| | Final-Item | Upgrade |
|---|---|---|
| Bedeutung | steht auf der Liste seines Final-Builds, auch für Söldner und Zweitwaffe | vorübergehend bessere Ausrüstung |
| Bedingung | besser als das, was er dafür hat | er kann es sofort tragen, und der Tier ist mindestens 30 % höher |
| Level des Empfängers | egal | ab 40 |

Fertige Runenwörter zählen wie jedes andere Item. Für Runen und Basen gibt es eigene Regeln:

| | Runen | Basen für Runenwörter |
|---|---|---|
| Bedingung | dem Empfänger fehlt die Rune für ein Runenwort, das sein Build gerade herstellen will | richtige Sockelzahl für so ein Runenwort, und er hat noch keine Base dafür |
| Level des Empfängers | egal | ab 40 |
| Welche | jede, egal wie hoch oder niedrig | normal und superior, leer, mit mindestens 2 Sockeln und den Werten aus der Pickit-Zeile (z. B. Paladinschild mit Resistenzen). Klassen-Items auch ohne Sockel, wenn das Pickit des Empfängers sie so sucht; er sockelt sie selbst |

Runen für Würfelrezepte oder zum Sockeln anderer Items zählen nicht als Bedarf des Empfängers.

**Was nicht geteilt wird:**

1. **Zuerst zählt der Eigenbedarf.** Was der Finder selbst braucht, bietet er nicht an: Ausrüstung, Söldner, Cube-Rezepte, Runenwörter, Crafting. Von mehreren gleichen Runen behält er so viele, wie seine eigenen Runenwörter brauchen, und bietet nur den Rest an.
2. **Was auf den Mule soll:** Items auf `Config.AutoMule.Force` oder `Config.AutoMule.Trigger`.
3. **Was nicht weitergegeben werden soll:** Quest-Items und einzigartige Charms (z. B. Annihilus, Fackel).
4. **Edelsteine und Juwelen:** Sie werden nur für Würfelrezepte oder zum Sockeln gebraucht.
5. **Magische Klassen-Items**, z. B. blaue Paladinschilde, Sorc-Orbs oder Druidenfelle. Normal, selten, Set und einzigartig werden geteilt. Zepter, Stäbe und Zauberstäbe kann jede Klasse tragen, sie werden auch in magisch geteilt.

## Ablauf

### 1. Wunschliste

Jeder Bot schreibt nach `logs/Sharing.<Profil>.json`, was er sucht, und zwar als Pickit-Zeilen, so wie SoloPlay sie für ihn geladen hat:

| Zeilen für | ab Level |
|---|---|
| Final-Build, solange er kein passendes Item hat | jedem |
| Runen, die ihm für Runenwörter fehlen | jedem |
| Basen für Runenwörter, für die er noch keine hat (ab 2 Sockel, Klassen-Items auch ohne) | 40 |
| alle Ausrüstung, die er beim Leveln tragen würde | 40 |

In der Datei steht nur, was er sucht, nicht wofür. Wie ein Item behandelt wird, entscheidet der Finder am Item selbst.

Werte wie Level oder Schwierigkeitsgrad stehen schon ausgerechnet in den Zeilen. Bei der Ausrüstung zum Leveln stehen auch die Grenzen darin, die er tragen kann: Level, Stärke, Geschick und ein Item-Level höchstens 25 unter seinem Level. Der Tier steht nicht darin, den berechnet der Empfänger selbst. Nicht auf der Liste stehen Tränke und anderer Verbrauch, Quest-Items, Zutaten für den Würfel und die Zeilen aus `.nip`-Dateien. Final-Charms stehen in einem eigenen Feld.

Die anderen lesen die Listen beim Spielstart und bei jedem Stadtbesuch.

### 2. Aufheben

Der Finder hebt auf, was auf eine Zeile eines anderen passt, auch unidentifiziert, wenn es noch passen könnte. Damit er nicht alles mitnimmt, gilt:

- **Nur für Runen** geht er extra in die Stadt, um Platz zu schaffen. Alles andere nimmt er nur mit, wenn es ins Inventar passt.
- **Höchstens 3 Items und 5 Runen** für andere gleichzeitig, reservierte und noch nicht angebotene zusammen.
- **Nach einem Nein** hebt er dieselbe Sorte (gleiches Grund-Item, gleiche Qualität) in diesem Spiel für diesen Bot nicht mehr auf. Das gilt nicht für Basen, weil die nächste eine andere Sockelzahl oder bessere Werte haben kann.

**Weiße Items (normal und superior)** muss niemand identifizieren. Deshalb fragt der Finder schon, wenn sie noch am Boden liegen, und hebt sie erst nach einem Ja auf. Er wartet nicht auf die Antworten, sondern spielt weiter, sie dürfen bis zu einer Minute dauern. Ist er dann schon weitergelaufen, geht er zurück, sobald keine Monster in der Nähe sind und solange er noch in derselben Area ist. Sonst bleibt das Item liegen. Weiße Items, die er ohnehin zum Verkaufen aufhebt, bietet er wie alles andere in der Stadt an.

So hebt ein Barbar einen seltenen Sorc-Orb auf, einen magischen aber nicht. Charms bietet er nur an, wenn er sie ohnehin schon hat.

### 3. Nachfragen

**Gecraftete Items**, die der Bot nicht selbst braucht, bietet er gleich nach dem Craften an. **Abgelegte Ausrüstung** (eigene und die des Söldners) behält er, wenn sie auf eine Zeile eines anderen passt und Platz ist, und bietet sie beim selben oder nächsten Stadtbesuch an. Ein früheres Nein zur selben Sorte zählt dabei nicht.

Für alles, was nicht schon am Boden angefragt wurde: Beim ersten Stadtbesuch nach dem Fund fragt der Finder alle Bots, bei denen eine Zeile passt, unidentifizierte Items erst nach dem Identifizieren. **Jeder Fund wird nur einmal angeboten.** Was schon vor dem Spiel in der Truhe oder im Inventar lag, bietet er nicht mehr an. Die Gefragten vergleichen das Item mit ihrer eigenen Ausrüstung und antworten `final`, `upgrade` oder `no`.

- Er wartet höchstens eine Sekunde. **Keine Antwort zählt als Nein.**
- Wollen es mehrere, gewinnt Final vor Upgrade, danach die größere Verbesserung.
- **Bei Runen** gewinnt, wer in das Spiel des Finders kommen kann (Normal, Alptraum, Hölle), und davon der Erste, der antwortet. Kann keiner kommen, bekommt sie der Erste, der antwortet, und der Finder muss zu ihm.
- Will es niemand, macht SoloPlay damit, was es immer macht: meist verkaufen. Runen ab Vex behält es.

Ist der Empfänger gerade zwischen zwei Spielen, kann er nicht antworten. Der Fund geht dann an einen anderen oder wird verkauft. Das ist Absicht, damit der Finder nichts sammelt.

### 4. Reservieren

Nach einem Ja behält der Finder das Item: Es wird weder verkauft noch gemult. Jeder Bot reserviert höchstens 3 Items und zusätzlich 5 Runen. Die Reservierung endet, wenn

- es nach 3 weiteren Spielen des Finders nicht abgeholt wurde,
- der Finder den Platz braucht (zuerst gibt er Upgrades auf, Final-Items und Runen erst, wenn das nicht reicht) oder
- der Charakter des Empfängers ersetzt wurde.

Bei Runen endet sie auch, wenn der Finder die Rune inzwischen selbst für ein Runenwort braucht oder sie nicht mehr auf der Wunschliste des Empfängers steht. Geprüft wird beim Spielstart, bei jedem Stadtbesuch und direkt vor der Übergabe.

### 5. Übergeben

1. Wer von beiden zuerst zwischen zwei Spielen ist, tritt als Gast dem Spiel des anderen bei. Das gilt auch direkt nach dem Start des Profils. Er muss dessen Schwierigkeitsgrad schon erreicht haben.
   Vor dem Beitritt wartet er wie ein Follower-Bot: nach einem Spiel mindestens 5 Sekunden (`JoinGameDelay` in `StarterConfig.js` ist darin enthalten), dazu das `JoinDelay` des Profils, falls es in `AdvancedConfig.js` eines hat. Direkt nach dem Start des Profils zählt nur das `JoinDelay`.
2. Der Gast wartet an der Truhe in Akt 1, höchstens 3 Minuten.
3. Sobald der Gast an der Truhe steht, unterbricht der Gastgeber seinen Run und kommt in die Stadt, so wie SoloPlay es bei fehlenden Tränken macht. Kann er gerade nicht weg, z. B. in manchen Bosskämpfen oder am Arreat Summit, kommt er, sobald es geht. Er wartet höchstens 20 Sekunden.
4. Beide legen ab, was für den anderen reserviert ist, und heben auf, was für sie bestimmt ist. Es geht also in beide Richtungen.
5. Was liegen bleibt, z. B. weil das Inventar voll ist, versucht der Geber wieder mitzunehmen.
6. Der Gast verlässt das Spiel und startet sein eigenes. Der Gastgeber spielt weiter.

Treffen sie sich nicht, bleibt das Item reserviert, und sie versuchen es zwischen späteren Spielen erneut.

## Beispiel

Ein Barbar (Level 45) findet einen seltenen Orb. Bei der Sorc (Level 48) steht eine Zeile für Orbs auf der Liste.

1. Der Barbar hebt den Orb auf, identifiziert ihn und fragt in der Stadt nach.
2. Die Sorc antwortet `upgrade`, 60 % besser. Der Barbar behält den Orb.
3. Das Spiel der Sorc endet zuerst. Sie tritt dem Spiel des Barbaren bei und wartet an der Truhe.
4. Der Barbar unterbricht seinen Run, kommt in die Stadt und legt den Orb ab, die Sorc hebt ihn auf und geht.

## Nachschauen und einstellen

`logs/SharingLog.txt` zeigt, was passiert, und nennt dabei die Profile. Dieselben Meldungen in der Konsole des Managers nennen stattdessen den Char und das Spiel:

| Eintrag | Bedeutung |
|---|---|
| `Started, mode …, upgrades and bases from level …` | bei jedem Spielstart: Modus, `upgrades.minLevel` und das eigene Level |
| `Wrote our wish list: …` | bei jedem Spielstart: Zahl der Pickit-Zeilen auf der eigenen Wunschliste |
| `Wish lists found: …` | bei jedem Spielstart: gefundene Wunschlisten und wie viele ihrer Pickit-Zeilen übernommen wurden |
| `Picked up … for …, line: …` | für einen anderen aufgehoben, genannt sind der erste, bei dem eine Zeile passt, und diese Zeile |
| `Asked about …: …` | Antworten der Gefragten: `final`, `upgrade`, `no` oder `no answer` (nicht rechtzeitig geantwortet oder der Bot läuft nicht) |
| `Asked nobody about …` | aufgehoben, passt aber nach dem Identifizieren auf keine Zeile mehr |
| `Left … behind, … wanted it` / `Went back for … but didn't get it, …` | das Ja für ein Item am Boden kam zu spät, oder es ließ sich nicht aufheben |
| `Keeping … for …` | ein anderer will es, also reserviert; steht auch in der Konsole des Managers, mit Bild des Items |
| `… waits at the stash, going to town` | der Gastgeber unterbricht seinen Run für den Gast |
| `Got … from …` | übergeben; das schreibt nur der Empfänger, auch in die Konsole des Managers |
| `Between two games, profiles to visit: …` | zwischen zwei Spielen: Bots, die etwas für ihn haben oder für die er etwas hat |
| `Asked … for a visit: no invitation` | keine Einladung innerhalb von 5 Sekunden |
| `… asks to visit us: …` | beim Gastgeber: eingeladen oder abgelehnt, mit Grund |
| `Visiting … in …` | tritt dem Spiel bei; steht auch in der Konsole des Managers |
| `Joined …, to give: …, to get: …` | der Gast ist im Spiel: was er übergibt und was er bekommt; steht auch in der Konsole des Managers |
| `Visit to … aborted: …` | der Gast bricht ab, mit Grund, z. B. `didn't come to the stash`; steht auch in der Konsole des Managers |
| `No longer keeping …` | Reservierung verfallen, bei Runen mit Grund: selbst gebraucht (`we need it ourselves`) oder nicht mehr gewünscht (`it isn't on its wish list anymore`) |
| `Out of space, …` | diese Reservierungen wegen Platzmangel aufgegeben, Upgrades vor Final-Items |
| `Would share …` / `Would pick up …` | nur im Modus `"log"`: wäre geteilt / aufgehoben worden |

Einstellungen in `libs/SoloPlay/Settings/SharingConfig.js`:

| Einstellung | Standard | Wirkung |
|---|---|---|
| `mode` | `"off"` | `"off"` aus, `"log"` nur protokollieren, `"on"` teilen |
| `profiles` | `[]` | nur diese Profile teilen, leer = alle |
| `maxReserved` | `3` | höchstens so viele Items für andere behalten, ohne Runen |
| `maxRunes` | `5` | dasselbe für Runen |
| `expireGames` | `3` | Spiele, bis eine Reservierung verfällt |
| `upgrades.enabled` | `true` | `false` = nur Final-Items und Runen |
| `upgrades.minLevel` | `40` | Mindestlevel des Empfängers für Upgrades und Basen |
| `upgrades.minGain` | `0.3` | nötige Verbesserung, 0.3 = 30 % |
