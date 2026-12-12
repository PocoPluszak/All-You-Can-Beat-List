/*
 * Level data, ordered by difficulty (rank 1 is the hardest).
 * This is placeholder data, so replace it with your own levels.
 *
 * Each level:
 *   rank                     position on the list, starting at 1
 *   name, creator, verifier  strings
 *   id                       the in-game level ID (string)
 *   minPercent               lowest percentage that counts as a record
 *   video                    verification video URL ("" if none)
 *   records                  everyone else with a completion or progress:
 *                            { player, percent, video }
 *
 * Only 100% records (and the verification) award points.
 */
const LEVELS = [
  {
    rank: 1,
    name: "Neon Abyss",
    creator: "Aurex",
    verifier: "Nimbus",
    id: "90000000",
    minPercent: 100,
    video: "",
    records: [
      { player: "Zephyr", percent: 100, video: "" }
    ]
  },
  {
    rank: 2,
    name: "Crimson Static",
    creator: "Kitsune",
    verifier: "Quill",
    id: "88765433",
    minPercent: 100,
    video: "",
    records: [
      { player: "Lumi", percent: 100, video: "" },
      { player: "Sable", percent: 100, video: "" },
      { player: "Atlas", percent: 100, video: "" }
    ]
  },
  {
    rank: 3,
    name: "Voidwalker",
    creator: "Vael",
    verifier: "Nimbus",
    id: "87530866",
    minPercent: 100,
    video: "",
    records: [
      { player: "Quill", percent: 100, video: "" },
      { player: "Pixel", percent: 100, video: "" },
      { player: "Zephyr", percent: 100, video: "" },
      { player: "Karo", percent: 82, video: "" },
      { player: "Rook", percent: 100, video: "" }
    ]
  },
  {
    rank: 4,
    name: "Hollow Pulse",
    creator: "Moxie",
    verifier: "Quill",
    id: "86296299",
    minPercent: 100,
    video: "",
    records: [
      { player: "Ember", percent: 100, video: "" },
      { player: "Nimbus", percent: 100, video: "" }
    ]
  },
  {
    rank: 5,
    name: "Glass Cathedral",
    creator: "Dravik",
    verifier: "Nimbus",
    id: "85061732",
    minPercent: 100,
    video: "",
    records: [
      { player: "Karo", percent: 100, video: "" },
      { player: "Rook", percent: 100, video: "" },
      { player: "Quill", percent: 100, video: "" },
      { player: "Pixel", percent: 69, video: "" }
    ]
  },
  {
    rank: 6,
    name: "Ashen Circuit",
    creator: "Ilsa",
    verifier: "Quill",
    id: "83827165",
    minPercent: 100,
    video: "",
    records: [
      { player: "Sable", percent: 100, video: "" }
    ]
  },
  {
    rank: 7,
    name: "Moonlit Sprint",
    creator: "Nuro",
    verifier: "Nimbus",
    id: "82592598",
    minPercent: 100,
    video: "",
    records: [
      { player: "Pixel", percent: 100, video: "" },
      { player: "Zephyr", percent: 100, video: "" },
      { player: "Karo", percent: 100, video: "" }
    ]
  },
  {
    rank: 8,
    name: "Titan’s Descent",
    creator: "Tavi",
    verifier: "Quill",
    id: "81358031",
    minPercent: 100,
    video: "",
    records: [
      { player: "Nimbus", percent: 100, video: "" },
      { player: "Lumi", percent: 100, video: "" },
      { player: "Sable", percent: 100, video: "" },
      { player: "Atlas", percent: 67, video: "" },
      { player: "Ember", percent: 100, video: "" }
    ]
  },
  {
    rank: 9,
    name: "Echo Furnace",
    creator: "Aurex",
    verifier: "Nimbus",
    id: "80123464",
    minPercent: 100,
    video: "",
    records: [
      { player: "Rook", percent: 100, video: "" },
      { player: "Quill", percent: 100, video: "" }
    ]
  },
  {
    rank: 10,
    name: "Silent Overdrive",
    creator: "Kitsune",
    verifier: "Quill",
    id: "78888897",
    minPercent: 100,
    video: "",
    records: [
      { player: "Atlas", percent: 100, video: "" },
      { player: "Ember", percent: 100, video: "" },
      { player: "Nimbus", percent: 100, video: "" },
      { player: "Lumi", percent: 89, video: "" }
    ]
  },
  {
    rank: 11,
    name: "Rift Lullaby",
    creator: "Vael",
    verifier: "Nimbus",
    id: "77654330",
    minPercent: 100,
    video: "",
    records: [
      { player: "Zephyr", percent: 100, video: "" }
    ]
  },
  {
    rank: 12,
    name: "Plasma Garden",
    creator: "Moxie",
    verifier: "Quill",
    id: "76419763",
    minPercent: 100,
    video: "",
    records: [
      { player: "Lumi", percent: 100, video: "" },
      { player: "Sable", percent: 100, video: "" },
      { player: "Atlas", percent: 100, video: "" }
    ]
  },
  {
    rank: 13,
    name: "Obsidian Wave",
    creator: "Dravik",
    verifier: "Nimbus",
    id: "75185196",
    minPercent: 75,
    video: "",
    records: [
      { player: "Quill", percent: 100, video: "" },
      { player: "Pixel", percent: 100, video: "" },
      { player: "Zephyr", percent: 100, video: "" },
      { player: "Karo", percent: 87, video: "" },
      { player: "Rook", percent: 100, video: "" }
    ]
  },
  {
    rank: 14,
    name: "Static Bloom",
    creator: "Ilsa",
    verifier: "Quill",
    id: "73950629",
    minPercent: 75,
    video: "",
    records: [
      { player: "Ember", percent: 100, video: "" },
      { player: "Nimbus", percent: 100, video: "" }
    ]
  },
  {
    rank: 15,
    name: "Zero Gravity Rain",
    creator: "Nuro",
    verifier: "Nimbus",
    id: "72716062",
    minPercent: 75,
    video: "",
    records: [
      { player: "Karo", percent: 100, video: "" },
      { player: "Rook", percent: 100, video: "" },
      { player: "Quill", percent: 100, video: "" },
      { player: "Pixel", percent: 74, video: "" }
    ]
  },
  {
    rank: 16,
    name: "Cinder Harbor",
    creator: "Tavi",
    verifier: "Quill",
    id: "71481495",
    minPercent: 75,
    video: "",
    records: [
      { player: "Sable", percent: 100, video: "" }
    ]
  },
  {
    rank: 17,
    name: "Mirage Engine",
    creator: "Aurex",
    verifier: "Nimbus",
    id: "70246928",
    minPercent: 75,
    video: "",
    records: [
      { player: "Pixel", percent: 100, video: "" },
      { player: "Zephyr", percent: 100, video: "" },
      { player: "Karo", percent: 100, video: "" }
    ]
  },
  {
    rank: 18,
    name: "Nocturne Rush",
    creator: "Kitsune",
    verifier: "Quill",
    id: "69012361",
    minPercent: 75,
    video: "",
    records: [
      { player: "Nimbus", percent: 100, video: "" },
      { player: "Lumi", percent: 100, video: "" },
      { player: "Sable", percent: 100, video: "" },
      { player: "Atlas", percent: 72, video: "" },
      { player: "Ember", percent: 100, video: "" }
    ]
  },
  {
    rank: 19,
    name: "Fractured Sky",
    creator: "Vael",
    verifier: "Nimbus",
    id: "67777794",
    minPercent: 75,
    video: "",
    records: [
      { player: "Rook", percent: 100, video: "" },
      { player: "Quill", percent: 100, video: "" }
    ]
  },
  {
    rank: 20,
    name: "Last Light Protocol",
    creator: "Moxie",
    verifier: "Quill",
    id: "66543227",
    minPercent: 75,
    video: "",
    records: [
      { player: "Atlas", percent: 100, video: "" },
      { player: "Ember", percent: 100, video: "" },
      { player: "Nimbus", percent: 100, video: "" },
      { player: "Lumi", percent: 94, video: "" }
    ]
  },
  {
    rank: 21,
    name: "Velvet Inferno",
    creator: "Dravik",
    verifier: "Nimbus",
    id: "65308660",
    minPercent: 100,
    video: "",
    records: [
      { player: "Zephyr", percent: 100, video: "" }
    ]
  },
  {
    rank: 22,
    name: "Quantum Orchard",
    creator: "Ilsa",
    verifier: "Quill",
    id: "64074093",
    minPercent: 100,
    video: "",
    records: [
      { player: "Lumi", percent: 100, video: "" },
      { player: "Sable", percent: 100, video: "" },
      { player: "Atlas", percent: 100, video: "" }
    ]
  },
  {
    rank: 23,
    name: "Dusk Machine",
    creator: "Nuro",
    verifier: "Nimbus",
    id: "62839526",
    minPercent: 100,
    video: "",
    records: [
      { player: "Quill", percent: 100, video: "" },
      { player: "Pixel", percent: 100, video: "" },
      { player: "Zephyr", percent: 100, video: "" },
      { player: "Karo", percent: 92, video: "" },
      { player: "Rook", percent: 100, video: "" }
    ]
  },
  {
    rank: 24,
    name: "Paper Thunder",
    creator: "Tavi",
    verifier: "Quill",
    id: "61604959",
    minPercent: 100,
    video: "",
    records: [
      { player: "Ember", percent: 100, video: "" },
      { player: "Nimbus", percent: 100, video: "" }
    ]
  },
];
