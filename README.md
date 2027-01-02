![extract into](https://i.imgur.com/TcRmoRm.png)

*"the one bot to rule them all."*

For a quick kolbot+soloplay installer check out https://github.com/theBGuy/kolbot-soloplay-installer

# Table of contents
- [What is SoloPlay?](#the-big-question-what-is-kolbot-soloplay)
- [Features](#features)
- [Characters and Build](#available-characters-and-builds)
- [Modes](#new-modes)
- [FAQ](#frequently-asked-questions)
- [Sharing is Caring](#sharing-is-caring)
- [Install-Guide](#install-guide)
- [Extras](#extras)
- [Discord](#discord)
- [Donate](#donate)

# The big question, What is Kolbot-SoloPlay?
- SoloPlay is a D2BS based auto-play system to level any single legacy diablo 2 character class from 1-99. That sounds like a bunch of verbage so let me break it down a bit. D2BS stands for ``Diablo 2 Botting System`` if you are familiar with Kolbot that is what you are using. SoloPlay only works for Diablo 2, so before you ask it is not for Diablo 2 Resurrected. Alright next, what is an auto-play system? In simple terms, SoloPlay works by set it and forget philosophy. It is profile driven so the only thing you need to worry about is filling out the profile with the correct format and then press start (how to set up the profile is defined below). After that it takes care of the rest, no setting up config files or settings files (like sonic or horde), ect. The goal is to be the fastest leveling system there is across all modes (classic/expansion, hardcore/softcore, ladder/non-ladder)

## **Important Notes:** 
- This script is designed to be only run from [https://github.com/blizzhackers/kolbot](https://github.com/blizzhackers/kolbot). Most errors occur from using the wrong Kolbot repo installation. 
- **This script requires the English version of Diablo 2 to be installed.**

# Features
- Operates in Hell difficulty within 24 hours (the exception is the barbarian class that takes 48)
  - **NOTE:** Classic mode will take a little longer
- Final build options, or what the bot will build to (I.E Light sorceress, Hammerdin, ect) (see **[Frequently Asked Questions](#frequently-asked-questions)** for more info)
- Plays through and finishes the game
- Hire class/build specific mercenary
- Fully configured Auto Equip (Primary, Secondary, and Charms) for bot and mercenary
- Makes and equips CTA and spirit shield on swap
    - **NOTE:** Some classes don't use CTA and spirit:
      - Barbarian class uses duel Bo sticks.
      - Cold based sorceress builds use CTA and Lidless for the lower strength requirment.
      - Wereform druid builds use Mang-Songs Staff for the +5 all skills bonus. 
- Fully configured use of socketable items for both leveling gear and end-game gear (Adding Perfect diamonds to a shield like Moser's and later replacing it with Um runes if it's our wanted end-game gear) (see **Config.socketables** inside the base config file for more info)
- Kill diablo clone in expansion
  - Will try to share Annhilus charm if online and already has one

# Available Characters and Builds
| Amazon | Sorceress | Necromancer | Paladin | Barbarian | Druid | Assassin |
|:------:|:-------:|:-------:|:------:|:------:|:------:|:-----:|
| Javazon | Cold | Poison | Hammerdin| Whirlwind | Wind |Trapsin|
| *`Witchyzon`* | Blizzballer | Bone | Smiter| *`Immortalwhirl`* | Elemental | Whirlsin |
| | Meteorb | Summon | *`Auradin`* | Frenzy | Plaguewolf |
| | Blova | *`Griefmancer`* | Zealer | Uberconc | Wolf |
| | Lightning | | *`Torchadin`* | Singer |
| |  | | Classicauradin |  |
| |  | | Hammershock |  |
| |  | | *`Sancdreamer`* |  |
- **NOTE:** Expansion only builds marked as *`Expansion`*
- Navigate to ``kolbot\libs\SoloPlay\``[``BuildFiles``](./BuildFiles/) and open the file with the build name for a more in-depth description of each build

## New modes
- New modes are available: **Bumper**, **Socketmule**, and **Imbuemule**. Enter into your D2Bot# profiles info tag to make. 
    - The bot will then stop after completing mode requirments.
      - Shenk quest for Socketmule
      - Level 40 for a [Bumper](#q-what-is-a-bumper)
      - Default at level 30 for Imbuemule (**this can be edited in `/libs/SoloPlay/Settings/Settings.js` by changing ``stopLevel: 30,`` to be the level you want**.
      ```js
      imbue: {
        /**
        * set to true in use with tag Imbuemule to make next character after reaching goal until account is full
        */
        fillAccount: false,
        /**
        * @desc - level to stop at
        */
        stopLevel: 30,
      }
      ```
- **Note: These options only work in expansion.**

| Mode | Example |
|:------:|:-------:|
| Bumper | ![image](https://user-images.githubusercontent.com/60308670/131758626-46b8e886-726d-4751-bc33-aa750e2c5b0e.png) |
| Socketmule | ![Socketmule](https://user-images.githubusercontent.com/60308670/131758691-5fce3c06-05a0-4058-8abb-8d81d6d538a9.png) |
| Imbuemule | ![Imbuemule](https://user-images.githubusercontent.com/60308670/167488151-59e01f77-7d8f-4ae8-a0ae-120a02a758a6.png) |

# Frequently Asked Questions
### **Q: Why isn't the bot making the build I selected?**

**A:** The bot follows a set build progression. See next question.

### **Q: When will the bot change to the final build I selected?**

**A:** In classic, the bot will switch to the final build after it defeats diablo and meets a level requirement.
In expansion, it transitions to the final build when final gear requirements are met ``(Navigate to libs\SoloPlay\``[``BuildFiles\``](./BuildFiles/)) and look for the file with the name of the final build you choose to see what items are needed for each build and what level is required for classic.

### **Q: Where can I see what items are used in the final build I selected?**

**A:** Same place as above answer ``(Navigate to libs\SoloPlay\``[``BuildFiles\``](./BuildFiles/))

### **Q: The bot has beaten diablo (classic) / baal, so why isn't moving on to the next difficulty?**

**A:** The bot will only progress once it has reached a minimum character level (``navigate to libs\SoloPlay\``[``BuildFiles``](./BuildFiles/)``\classname\classname.js`` and see `CharInfo.levelCap` for level requirments) and will not start the next difficulty with negative resistances. If the bot is more than 5 levels higher than the minimum character level and has not reached the required resistances, it will automatically move to the next difficulty.

### **Q: How can I run more than one of the same class?**

**A:** Simply append a number after the class name. For example, if you want to run 5 sorceresses just name the profiles: `SCL-SORC-1`, `SCL-SORC-2`, `SCL-SORC-3`, `SCL-SORC-4`, `SCL-SORC-5`. Example Profile Names are listed at the bottom of the install guide.

### **Q: HELP!!! There is an error when starting the bot?**

**A:** There was a bad installation OR the profile settings are wrong. First verify that you using the kolbot version linked the install guide below. Next, confirm you have installed all the files into their proper locations. Finally, verify the profile name and infotag follow the format of the install guide's instructions.

### **Q: HELP!!! The bot auto created my account and I can't find the password!**

**A:** The info for each character created is saved under logs/Kolbot-SoloPlay/realm/ , look for the name of the character whos info you're trying to find and open up the .json file. 

### **Q: HELP!!! The bot isn't casting any skills!**

**A:** The bot uses packet casting for stability, which doesn't show the casting animations. It is actually casting the skills, if you would like to see the casting animations you will need to navigate to `libs\SoloPlay\Settings\Settings.js` and change forcePacketCasting to false.
```js
/**
 * @desc - hide casting animations for better stability (reduce d2bs crashes)
 */
forcePacketCasting: false,
```

### **Q: What is a Bumper?**

**A:** A Bumper is a level 40 character that has not done baal quest in normal and is used to "bump" low level characters to hell difficulty where they can power level following chaos runs. 

### **Q: Can I enable my own Pickit files?**

**A:** Yes, similar to how core kolbot works open the class config file located `libs\SoloPlay\Config\` and look for the section header.

`/* Pickit configuration. */`

add your pickit files here or uncomment the kolton nip already present.

### **Q: Does this work for Diablo 2 Resurected?**

**A:** No, Kolbot does not work with d2r and SoloPlay runs using Kolbot. SoloPlay only works on diablo 2. 

## Sharing is Caring

Profiles that play at the same time hand each other the items their builds need. A profile only gives away what it doesn't need itself. It is off by default.

### Setup

1. Open `libs/SoloPlay/Settings/SharingConfig.js`. If it is missing, start any SoloPlay profile once.
2. Set `mode` to `"log"`. The bots play as before and write what they would share to `logs/SharingLog.txt`.
3. If you like what you see there, set `mode` to `"on"`.

It needs a realm; single player characters can't join each other. The profiles must run on the same computer (or in the same container) and use the same realm, ladder, hardcore and expansion settings.

### What is shared

| | Final build items | Temporary upgrades |
|---|---|---|
| Picked up | items on another profile's final build list | items on another profile's leveling pickit that it can wear |
| Receiver needs it if | it is on its final build list and it has nothing as good | it can wear it now and the tier is at least 30% higher |
| Level of the receiver | any | 40 or higher |

Finished runewords are shared like any other item. Runes and bases follow their own rules:

- **Runes:** any rune the receiver still misses for a runeword its build makes, at any level. Runes for cube recipes or for socketing other items are not shared. The finder first keeps what its own runewords and recipes need. If several profiles need the rune, it goes to one that has reached the difficulty of the finder's game, and among those to the first that answers.
- **Bases:** normal and superior items with the right number of sockets (at least two) for a runeword the receiver wants to make and has no base for yet. Items that only one class can wear, e.g. paladin shields, also count without sockets if the receiver's pickit wants them that way. It sockets them itself. The runeword must be able to beat what the receiver wears: even with the best rolls, a base that only gives something worse is refused. A receiver who already wears that runeword only takes a base that is better than the worn one. Hammerdin and Bone, who make Spirits until one has perfect rolls, get bases for that but no runes. The receiver must be level 40 or higher.

Magic items that only one class can wear, e.g. paladin shields or orbs, are not shared. Scepters, staves and wands are. Gems, jewels and low quality items (cracked, crude, damaged) are not shared either. The limits can be changed in the config.

### How it works

**1. Wish list.** Every profile writes the pickit lines of what it is looking for to `logs/Sharing.<profile>.json`: open final build items, missing runes, wanted bases and leveling gear. Lines from `.nip` files are not included. Values such as `me.charlvl` are already filled in, and leveling lines also carry the level, strength and dexterity the profile has. The others read the lists when a game starts and on every town visit.

**2. Picking up.** The finder picks up what matches a line of another profile. Its own needs always come first. Only runes are worth an extra trip to town to make room. After a "no", it doesn't pick up the same base item in the same quality for that profile again in this game. Bases are exempt from this, because the next one may have the right sockets or better stats.

Normal and superior items have nothing to identify, so the finder asks while they are still on the ground, and picks them up only after a yes. It doesn't wait for the answers but plays on, they can take up to a minute. If it has moved on by then, it goes back as soon as no monsters are near, as long as it is still in the same area. Otherwise the item stays behind. Normal items that are picked up to sell anyway are asked about in town like everything else.

**3. Question.** For everything else: at the next town visit after a find, the finder asks every profile with a matching line, once per item. The receiver compares the item with its own gear and answers `final`, `upgrade` or `no`.

- No answer within a second counts as a no. This happens when the other profile is between two games, loading or visiting someone.
- If several profiles want an item, final build items win over upgrades, then the bigger gain wins. Runes follow the rule above.
- Crafted items the finder doesn't need are offered right after crafting. Gear that it or its mercenary replaces with something better is kept if it matches a line of another profile, and offered too.
- If nobody wants it, SoloPlay handles it as usual, so it is mostly sold. Items that were already in the stash or inventory when the game started aren't offered.

**4. Reservation.** After a yes the finder keeps the item, at most 3 items and 5 runes at a time. It is neither sold nor muled. The reservation ends when

- nobody collected the item within 3 more games of the finder,
- the finder needs the space,
- the receiver's character was replaced, or
- for runes: the finder needs the rune for a runeword by now, or it is no longer on the receiver's wish list.

**5. Handover.**

1. Whichever of the two is between games first, or was just started, asks the other for an invitation and joins as a guest. It must have reached the difficulty of that game. A host takes one guest at a time.
2. Before joining, the guest waits like a follower bot: at least 5 seconds after a game, plus the profile's `JoinDelay` from `AdvancedConfig.js` if it has one.
3. The guest waits at the act 1 stash for up to 3 minutes. As soon as the guest is there, the host interrupts its run and comes to town, the same way SoloPlay does when it needs potions. If it can't leave right now, e.g. in some boss fights or on the Arreat Summit, it comes as soon as it can.
4. Both drop what they keep for the other and pick up what is theirs, so items can go both ways. The giver tries to take back what is left on the ground.
5. The guest leaves, visits the next profile if there is one, and then makes its own game. The host carries on.

If they miss each other, the item stays reserved and they try again between later games.

### With AutoMule

- Items on `Config.AutoMule.Force` or `Config.AutoMule.Trigger` are muled and never offered.
- Items only wanted by your own pickit files are offered first and muled if nobody needs them.
- Runes for runewords you still want to make are not muled, even without a base. Surplus ones are.
- Reserved items are not muled. When both are due, muling comes first.

### Settings

`libs/SoloPlay/Settings/SharingConfig.js`. Restart the profiles after changing it.

| Setting | Default | Meaning |
|---|---|---|
| `mode` | `"off"` | `"off"`, `"log"` (only write what would be shared) or `"on"` |
| `profiles` | `[]` | only these profiles share with each other, empty = all |
| `maxReserved` | `3` | most items kept for others at the same time, without runes |
| `maxRunes` | `5` | the same for runes |
| `expireGames` | `3` | games of the finder until a reservation expires |
| `upgrades.enabled` | `true` | `false` = only final build items and runes |
| `upgrades.minLevel` | `40` | level the receiver needs for upgrades and bases |
| `upgrades.minGain` | `0.3` | how much higher the tier must be, 0.3 = 30% |

### Log

`logs/SharingLog.txt` shows what every profile does, with times in UTC. It names the profiles. The same messages in the manager's console name the character and the game instead. The most useful entries:

| Entry | Meaning |
|---|---|
| `Wish lists found: ...` | the other profiles, and how many of their pickit lines were loaded |
| `Picked up ... for ..., line: ...` | picked up for another profile because of this line |
| `Asked about ...: ...` | the answers: `final`, `upgrade`, `no` or `no answer`. For gear with how much better or worse it is than what the receiver wears, e.g. `no (+12%)` or `no (-35%)`. `no tier`: none of its pickit lines rates the item |
| `Keeping ... for ...` / `No longer keeping ...` | another profile wants it, so it is reserved (also shown in the manager's console, with the item's picture) / reservation ended |
| `Left ... behind, ... wanted it` / `Went back for ... but didn't get it, ...` | the yes for an item on the ground came too late, or it couldn't be picked up |
| `Between two games, profiles to visit: ...` | who has something for us, or gets something from us |
| `Visiting ... in ...` | joining as a guest, also shown in the manager's console |
| `Joined ..., to give: ..., to get: ...` | the guest is in the game: the items to hand over and to receive, also shown in the manager's console |
| `... waits at the stash, going to town` | the host interrupts its run for its guest |
| `Got ... from ...` | handed over, written by the receiver, also shown in the manager's console |
| `Visit to ... aborted: ...` | written by the guest with the reason, e.g. `didn't come to the stash`, also shown in the manager's console |
| `Couldn't publish ...` | our file wasn't updated, with the error behind it. The next town visit tries again |
| `... failed: ...` | an error in another step, with the place in the code. Each error is logged once per game |

### Code structure

Everything is in `Core/SharingIsCaring.js`, a global object with a few hooks that the other files call:

| Hook | Called from | What it does |
|---|---|---|
| `outOfGameCheck()` | `OOG/OOGOverrides.js`, in the lobby | visit other profiles |
| `inGameCheck()` | `SoloPlay.js`, at the start of a game | true if this game was a visit: hand over and leave |
| `start()` | `SoloPlay.js`, after all pickit lines are loaded | read the wish lists, restore reservations, write our own list |
| `checkItem()`, `onPicked()` | `Core/PickitOverrides.js` | pick up items for others, ask about normal and superior items on the ground |
| `collect()` | `Pickit.pickItems` in `Core/PickitOverrides.js` | go back for an item on the ground that somebody wants |
| `townVisit()` | `Town.doChores` in `Core/TownOverrides.js` | offer new finds, serve a waiting guest |
| `beforeSelling()` | `Town.clearInventory` and `Town.doChores` in `Core/TownOverrides.js` | last chance to offer before items are sold, the second time for crafted items and replaced gear |
| `onReplaced()` | `shouldKeep` in `Core/ItemPrototypes.js` | keep replaced gear until the others were asked |
| `keepItem()` | town, mule and `[maxquantity]` checks | true for items reserved for others |
| `isForOthers()` | `Core/PickitOverrides.js` and `Core/TownOverrides.js` | true for items that nobody was asked about yet, they aren't reported as "Kept" |
| `release()` | `Core/PickitOverrides.js` and `townVisit()` | give up all reservations when space is needed |

- **Files:** each profile only writes its own `logs/Sharing.<profile>.json`. It holds the character, realm, highest difficulty, wish list and reservations. Item ids change with every game, so reservations describe an item by its type, name, position and stats.
- **Messages:** profiles talk directly to each other's game window with `sendCopyData`, mode 90, as JSON. The types are `offer` and `answer` for the question, `visit` and `host` for the invitation, and `here`, `drop` and `picked` for the handover.
- **Judging an item:** an offer contains a snapshot of the item. The receiver turns it into a `MockItem` and scores it with its own tier functions.
- **Out of game:** core libraries such as `Misc` and `Town` aren't loaded there, so `outOfGameCheck()` must not use them.
- **Script contexts:** the out-of-game script is loaded once per game window, in-game scripts with every game. After an update of the out-of-game part, restart the profile.
- **Types:** see the `Sharing*` interfaces in `globals.d.ts`.
- **Self test:** run `SharingIsCaring.selfTest()` in game. It checks that items and their copies get the same score.

## Really Dumb Frequently Asked Questions
### **Q: Can I make my solo bots work together?**

**A:** NO. It is SOLO not team, not group, but SoloPlay

<Br>

# Install Guide

> ## ⚠️ READ THIS FIRST — you probably already have SoloPlay
> SoloPlay ships **inside** Kolbot as a git submodule, so downloading Kolbot downloads SoloPlay too.
>
> No Kolbot yet? Get it from [github.com/blizzhackers/kolbot](https://github.com/blizzhackers/kolbot) — **clone it with Git or GitHub Desktop**, then run `setup.bat`. That is the whole SoloPlay install.
>
> **Already have Kolbot? Open `\d2bs\kolbot\libs\SoloPlay`. Does it have files in it? Then SoloPlay is already installed — skip straight to step 4 below.**
>
> | How you got Kolbot | What to do |
> |:--|:--|
> | **Cloned it with Git, GitHub Desktop, or GitDesktop** *(recommended)* | Run `setup.bat` once. It pulls SoloPlay in for you. **Skip steps 1 - 3.a, start at step 4.** |
> | **Downloaded the .zip from GitHub** | GitHub .zip files do **NOT** include submodules, so `libs\SoloPlay` will be **empty**. Either re-download Kolbot with Git, or do steps 1 - 3.a by hand. |
>
> To update later, run `update.bat` — it updates Kolbot **and** SoloPlay. Do not copy files over a Git install by hand.

## Steps 1 - 3.a: Manual SoloPlay install — only if `libs\SoloPlay` is empty
*(zip downloads only — if you cloned with Git or GitHub Desktop, skip this whole section)*

| Step | Instructions | |
|:------:|:-------|-------:|
| 1.| Download Kolbot here: [github.com/blizzhackers/kolbot](https://github.com/blizzhackers/kolbot). |![blizzhackers github](https://github.com/user-attachments/assets/0667e3f0-06ba-4ca7-b3c4-187e0c9c289c) |
| 2.| Click the green button to Download SoloPlay. |![enter image description here](https://i.imgur.com/cNqZDbW.jpg) |
| 2.a| Open the newly downloaded soloplay folder so you see. |![soloplay-contents](https://github.com/user-attachments/assets/0cb61f9c-ea9e-4884-9a8d-97a4639e40a4)|
| 3.| Copy and paste: Copy the entire contents of SoloPlay into `\d2bs\kolbot\libs\SoloPlay`.| ![image](https://github.com/user-attachments/assets/54eb14ae-5716-425e-9fa0-523edea2b76c)|
|3.a|A successful installation will have `\d2bs\kolbot\libs\SoloPlay` look similar to the following image|![image](https://github.com/user-attachments/assets/f1f729d0-c3aa-4399-8068-c3cabfc14cf8)|

## Steps 4 - 9: Profile setup (everyone does this)

| Step | Instructions | |
|:------:|:-------|-------:|
| 4.| Select Add for new a Kolbot Profile. | ![Add-profile.jpg](https://imgur.com/tHs9ZoH.jpg)|
| 4.a| Select and Input a profile name. See the **[Possible Profile Name Choices](#possible-profile-names)** below for a list of available options. | ![extract into](https://i.imgur.com/2YcGKVH.png) |
| 4.b| ***Optional*** Input your account name. If no name than a random account is created. | |
| 4.c|***Optional*** Input your account password. If no name than a random password is created. | |
| 4.d|***Optional*** Input your character name. If no name than a random name is created. | ![enter character name](https://i.imgur.com/0jxaS8j.png) |
|5.| Select Entry Script `D2BotSoloPlay.dbj`.| ![Select Entry Script](https://i.imgur.com/f0vTLqC.png)|
|6.| Input your Info Tag Information. See **[Available Characters and Builds](#available-characters-and-builds)** or **[New modes](#new-modes)** for a a list of options. <br><br> Make sure the spelling matches the listed builds and there are no trailing spaces. | ![enter image description here](https://i.imgur.com/zVzOBQ7.png)|
|7.|Ensure your Game Path, Key List, Realm, Mode are all set on the settings you want to use then click Apply.||
|8.|Run the Bot.||
|9.|Enjoy!||

## Quick YouTube tutorial
* Overview + how to use github desktop
  - https://youtu.be/zppjWZUiSM0
* How to download with git or zip
  - https://youtu.be/X6xkRy4jOJ4

## Possible Profile Names 
| Prefix | Description|
|:----|:--|
|HCCNL| Hardcore Classic NonLadder|
|HCCL| Hardcore Classic Ladder|
|HCNL| Hardcore Expansion NonLadder|
|HCL| Hardcore Expansion Ladder|
|SCCNL| Softcore Classic NonLadder|
|SCCL| Softcore Classic Ladder|
|SCNL| Softcore Expansion NonLadder|
|SCL| Softcore Expansion Ladder|

| Suffix | Description|
|:----|:--|
|ZON| Amazon Class|
|SORC| Sorceress Class|
|NECRO| Necromancer Class|
|PAL| Paladin Class|
|BARB| Barbarian Class
|DRU| Druid Class|
|SIN| Assassin Class|

#### Example Profile Names
- **SCL-PAL** would make a softcore expansion ladder paladin
- **HCL-SIN** would make a hardcore expansion ladder assassin
- **SCNL-SORC** would make a softcore expansion nonladder sorceress
- **HCNL-DRU** would make a hardcore expansion nonladder druid
- **SCCL-NECRO** would make a softcore classic ladder necromancer
- **HCCL-NECRO** would make a hardcore classic ladder necromancer
- **SCCNL-PAL** would make a softcore classic nonladder paladin
- **HCCNL-SORC** would make a hardcore classic nonladder sorceress

# Extras
- Navigate to `libs\SoloPlay\Settings\Settings.js` for extra options
- Settings.js includes options such as:
  - plugyMode toggle (allow use of larger stash when using the Mod PlugY)
  - logging equipped items to D2Bot# Char Viewer tab
  - Overlay toggle
  - logPerformance toggle
  - fillAccount toggle for Socketmule/Bumper mode
    - if set to true and running Socketmule/Bumper mode once goal is reached bot restarts with a new character until account is full
  - Packet casting (casting animations) toggle
  - developerMode (load up profile in SoloPlay mode without starting scripts)
  - Debugging (auto-equip, crafting, junkCheck information printed to console)
  - stopAtLevel option (enter a profile and level to stop it once it meets the requirment)

## Single Player Additons
- Enable ladder runewords
  - Close D2Bot# then copy and paste the following into data/patch.json
    - `{"Name": "ladderrunewords", "Version":"1.14d","Module":14,"Offset":1452043, "Data": "kJCQkJCQkJCQkJCQkJCQkJCQkJA="}`
- Regenerate map each game
  - Close D2Bot# then copy and paste the following into data/patch.json
    - `{"Name": "regenmaps", "Version": "1.14d", "Module": 14, "Offset": 1483264, "Data": "6w=="}`
- **Note:** After re-launching D2Bot# a message will appear at the top saying *UPDATE AVAILABLE*, ignore this message there is no update. The application sees that patch.json is different than the standard download.

## Discord
**Big shout-out to Xcon for setting up this discord channel**
- If you have any questions please join me on my discord
https://discord.gg/5pjTC2zH6N

## Credits / Acknowledgements
Special thanks to [jaenster](https://github.com/jaenster) for inspiration that helped shape parts of this project's structure.

This project also draws inspiration from, and imports some modules from, the following projects:
- [Ryuk](https://github.com/jaenster/Ryuk)
- [jaenster-kolbot](https://github.com/jaenster/jaenster-kolbot)

Credit goes to jaenster for the ideas and work that influenced portions of SoloPlay.

## Contributing
Pull requests are welcome. For major changes, please open an issue first to discuss what you would like to change.

![Kolbot-SoloPlay Paladin](https://user-images.githubusercontent.com/60308670/165398785-8ef1afd7-d232-4bc4-a23e-a1f1321ce0ed.png)

## Donate
<a href="https://www.buymeacoffee.com/thebguy" target="_blank">
  <img src="https://cdn.buymeacoffee.com/buttons/default-orange.png" alt="Buy Me A Coffee" height="41" width="174">
</a>

[![Donate](https://img.shields.io/badge/PayPal-Donate-blue.svg?style=for-the-badge&logo=paypal)](https://www.paypal.com/paypalme/theBguy)

## Statistics (will become filled out as data becomes available)
| Level | Amazon | Sorceress | Necromancer | Paladin | Barbarian | Druid | Assassin |
|:------:|:------:|:-------:|:-------:|:------:|:------:|:------:|:-----:|
| 1-70 | ~ | 14h | ~ | 16h | ~ | ~ | ~ |
| 1-80 | ~ | 22h | ~ | ~ | ~ | ~ | ~ |
| 1-90 | ~ | ~ | ~ | ~ | ~ | ~ | ~ |
- **Note:** The times shown are for softcore expansion characters, TODO: add table for each variation of modes

## Brief History
Kolbot-SoloPlay was built off the base structure of SoloLeveling by isid0re. Autoplay scripts/systems aren't a new concept, some to note are sonic, autoplay, and AutoSorc. None of the existing ones were able to do other character classes though so SoloLeveling was created by modding Questing.js. Almost from the beginning, Isid0re and I were bouncing ideas off each other. At that time, I was working on a separate project. We discussed ideas that helped both of our projects. I officially joined in around 4 months or so after the Github repo went public and was actively involved in the project until 6/30/2021. I contributed updates including but not limited to: item based respec, the overlay, logging equipped items, showing tier values on items, many bug fixes, sorting, D2BotSoloCleaner, performance tracking, ect. Due to some personal conflicts between isid0re and myself, I decided to create GuysSoloLeveling to have all of my ideas in one place. On 6/30/2021 I created this repo and on 7/13/2021 I made it public. On 9/1/2021, I changed the name to Kolbot-SoloPlay after some major changes in structure and continue to update to make SoloPlay the best leveling system for legacy diablo 2.


## License
[GPL-3.0](https://choosealicense.com/licenses/gpl-3.0/)

[Back to top](#table-of-contents)
