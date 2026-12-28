/**
*  @filename    SharingConfig.js
*  @author      icommitdesnet
*  @desc        Settings for Sharing is Caring: SoloPlay profiles hand each other the items their builds need
*  @note        See the "Sharing is Caring" section in README.md
*
*/

(function (module) {
  /** @type {SharingConfig} */
  module.exports = {
    /**
     * "off" - do nothing
     * "log" - only log what would be shared (logs/SharingLog.txt), nothing extra is picked up or handed over
     * "on"  - share items
     */
    mode: "off",
    /**
     * Profiles that share with each other, e.g. ["SCL-SORC-001", "SCL-PAL-001"]. Empty = every profile using this.
     */
    profiles: [],
    /**
     * The most items one profile keeps for others at the same time, without runes
     */
    maxReserved: 3,
    /**
     * The same for runes. They are only kept for profiles that need them for a runeword.
     */
    maxRunes: 5,
    /**
     * An item that wasn't collected after this many games of its finder is treated as a normal item again
     */
    expireGames: 3,
    /**
     * Temporary upgrades and runeword bases, on top of the items on a profile's final build list
     */
    upgrades: {
      enabled: true,
      /**
       * Level the receiver needs. Before that nearly every item is an upgrade for someone.
       */
      minLevel: 40,
      /**
       * How much higher the tier must be than that of the equipped item, 0.3 = 30%
       */
      minGain: 0.3,
      /**
       * How many weak slots a profile asks others to pick up rare, set and unique items for. 0 = none
       */
      soughtSlots: 2,
    },
  };
})(module);
