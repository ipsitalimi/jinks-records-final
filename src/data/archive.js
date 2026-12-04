/**
 * The archive index. A working prototype: entries are editorial notes written
 * for this build, not catalogue records imported from a collection database.
 */
export const ARCHIVE_CATEGORIES = [
  "Artists",
  "Albums",
  "Genres",
  "Scenes",
  "Labels",
  "Music History",
];

export const ARCHIVE = [
  {
    id: "a-anthrax",
    category: "Artists",
    title: "Anthrax",
    meta: "New York · formed 1981",
    note:
      "The New York end of the thrash triangle, closer to hardcore matinees than to the West Coast. Their early records are a document of two scenes learning to share a stage, and of how quickly a joke can turn into a template.",
    related: ["a-thrash", "a-bay-area", "a-spreading"],
  },
  {
    id: "a-blondie",
    category: "Artists",
    title: "Blondie",
    meta: "New York · formed 1974",
    note:
      "A band that treated the pop single as an experimental form. They came out of the Bowery, kept the girl-group records in the set, and ended up with a disco number one — a route nobody else managed to repeat convincingly.",
    related: ["a-new-wave", "a-cbgb", "a-photocopy"],
  },
  {
    id: "a-deftones",
    category: "Artists",
    title: "Deftones",
    meta: "Sacramento · formed 1988",
    note:
      "The band that made heaviness a question of atmosphere. Their records trade volume for texture, and the result is one of the few sounds from that era that later bands still find useful.",
    related: ["a-white-pony", "a-nu-metal"],
  },
  {
    id: "a-iron-maiden",
    category: "Artists",
    title: "Iron Maiden",
    meta: "London · formed 1975",
    note:
      "The most literary band of the British metal wave: history, mythology and long instrumental passages, all delivered at a gallop. Their sleeve art became as recognisable as the songs.",
    related: ["a-beast", "a-vertigo"],
  },
  {
    id: "a-radiohead",
    category: "Artists",
    title: "Radiohead",
    meta: "Oxford · formed 1985",
    note:
      "Five musicians who kept dismantling their own successful format. Their late-nineties records are the point where alternative rock stopped trusting the guitar to carry the whole argument.",
    related: ["a-ok-computer", "a-lp"],
  },
  {
    id: "a-spreading",
    category: "Albums",
    title: "Spreading the Disease",
    meta: "1985 · Megaforce",
    note:
      "A second album that functions as a bridge: hardcore speed on one side, the operatic chorus on the other. It is the sound of a regional scene working out what it wants to be at scale.",
    related: ["a-anthrax", "a-thrash", "a-megaforce"],
  },
  {
    id: "a-white-pony",
    category: "Albums",
    title: "White Pony",
    meta: "2000 · Maverick",
    note:
      "An album that took the most rigid form of its moment and made it fluid. Its influence shows up less in riffs than in the willingness to leave space in a heavy song.",
    related: ["a-deftones", "a-nu-metal"],
  },
  {
    id: "a-ok-computer",
    category: "Albums",
    title: "OK Computer",
    meta: "1997 · Parlophone",
    note:
      "Recorded in a country house, assembled in a city studio, and released into a decade that was not ready for its mood. The rare record whose sleeve design is quoted as often as its songs.",
    related: ["a-radiohead", "a-lp", "a-sleeve"],
  },
  {
    id: "a-dark-side",
    category: "Albums",
    title: "The Dark Side of the Moon",
    meta: "1973 · Harvest",
    note:
      "A concept album about ordinary pressure, built with the most elaborate studio rig in London and sold as a piece of domestic equipment. Its long chart life says as much about the seventies as the music does.",
    related: ["a-progressive", "a-sleeve"],
  },
  {
    id: "a-thrash",
    category: "Genres",
    title: "Thrash Metal",
    meta: "US · early 1980s",
    note:
      "Hardcore punk tempo, metal amplification, and a tape-trading network that moved faster than any label. Its history is written in photocopied zines and demo cassettes as much as in records.",
    related: ["a-bay-area", "a-megaforce", "a-photocopy"],
  },
  {
    id: "a-new-wave",
    category: "Genres",
    title: "New Wave",
    meta: "1976 — 1984",
    note:
      "A marketing term that swallowed a dozen different ideas. At its best it was punk's energy with pop's discipline, and it made the single the most interesting object in the shop.",
    related: ["a-blondie", "a-cbgb"],
  },
  {
    id: "a-progressive",
    category: "Genres",
    title: "Progressive Rock",
    meta: "1969 — 1979",
    note:
      "Long-form structure, studio-as-instrument, and a belief that a rock band could carry a suite. Dated by some, endlessly useful to anyone who has ever cared about a gatefold.",
    related: ["a-dark-side", "a-sleeve", "a-lp"],
  },
  {
    id: "a-nu-metal",
    category: "Genres",
    title: "Nu Metal",
    meta: "1994 — 2003",
    note:
      "Downtuned guitars, turntables and a rhythm section borrowed from funk. Dismissed at the time, then quietly absorbed into almost everything heavy that came afterwards.",
    related: ["a-deftones", "a-white-pony"],
  },
  {
    id: "a-cbgb",
    category: "Scenes",
    title: "CBGB & the Bowery",
    meta: "New York · 1973 — 1980",
    note:
      "A country and bluegrass bar that became the room where American punk, new wave and no wave all rehearsed in public. The flyer wall by the door is the reason half of this archive exists.",
    related: ["a-blondie", "a-new-wave", "a-photocopy"],
  },
  {
    id: "a-bay-area",
    category: "Scenes",
    title: "Bay Area Thrash",
    meta: "California · 1981 — 1989",
    note:
      "A scene built on tape trading, warehouse shows and a stubbornly independent distribution network. Its economics are as interesting as its riffs.",
    related: ["a-thrash", "a-megaforce", "a-anthrax"],
  },
  {
    id: "a-rhine",
    category: "Scenes",
    title: "The Rhine & Düsseldorf",
    meta: "Germany · 1970 — 1985",
    note:
      "A city that produced both electronic minimalism and a stubborn record-shop culture. The Rhine corridor moved records between Cologne, Düsseldorf and the Netherlands long before anyone called it a network.",
    related: ["a-progressive", "a-lp"],
  },
  {
    id: "a-megaforce",
    category: "Labels",
    title: "Megaforce Records",
    meta: "New York · founded 1982",
    note:
      "A label that started in a shop and grew into the distribution backbone of East Coast metal. Its catalogue is a lesson in how small rooms scale.",
    related: ["a-thrash", "a-anthrax", "a-spreading"],
  },
  {
    id: "a-vertigo",
    category: "Labels",
    title: "Vertigo",
    meta: "London · 1969 — 1980s",
    note:
      "A subsidiary built for the heavier end of the British roster, with a spiral label design that collectors still use as a dating tool.",
    related: ["a-iron-maiden", "a-beast"],
  },
  {
    id: "a-beast",
    category: "Albums",
    title: "The Number of the Beast",
    meta: "1982 · EMI",
    note:
      "The album that carried British metal from the pub circuit to the top of the charts, and the first to feature the lineup most people picture when they hear the name.",
    related: ["a-iron-maiden", "a-vertigo"],
  },
  {
    id: "a-lp",
    category: "Music History",
    title: "The LP as an object",
    meta: "1948 — present",
    note:
      "Twelve inches, two sides, roughly forty-five minutes of attention. The format shaped how records were written, sequenced and sold, and its constraints are still audible in music made for streaming.",
    related: ["a-sleeve", "a-progressive"],
  },
  {
    id: "a-photocopy",
    category: "Music History",
    title: "The photocopied flyer",
    meta: "1976 — 1986",
    note:
      "Cheap, fast, and impossible to control. The photocopier gave every scene its own print culture, and gave the archive most of the paper it now worries about preserving.",
    related: ["a-cbgb", "a-thrash"],
  },
  {
    id: "a-sleeve",
    category: "Music History",
    title: "The sleeve as a statement",
    meta: "1967 — present",
    note:
      "Gatefolds, lyric inserts, banned covers, deliberate blanks. For a stretch of the twentieth century the sleeve carried the argument the music could not say out loud.",
    related: ["a-lp", "a-ok-computer", "a-dark-side"],
  },
];

export const archiveById = Object.fromEntries(ARCHIVE.map((e) => [e.id, e]));

/** The six ways into the collection, with the copy used on the archive page. */
export const ARCHIVE_SUBJECTS = [
  {
    name: "Artists",
    description:
      "The people behind the noise. Essential discographies, defining moments, unlikely influences and the occasional detour.",
  },
  {
    name: "Albums",
    description:
      "Records worth returning to. The landmark releases, the overlooked favourites and the albums that sound different every time.",
  },
  {
    name: "Genres",
    description:
      "A loose map of musical territory. Rock, alternative, post-punk, heavy metal, Britpop, progressive and everything that refuses to sit neatly in one category.",
  },
  {
    name: "Scenes",
    description:
      "The places and movements that made the music. Cities, venues, communities and moments that gave entire generations a sound of their own.",
  },
  {
    name: "Labels",
    description:
      "The independent institutions, influential imprints and record companies that helped bring important music into the world.",
  },
  {
    name: "Music History",
    description:
      "The stories behind the sound. Cultural shifts, defining releases, forgotten movements and the moments that changed what came next.",
  },
];