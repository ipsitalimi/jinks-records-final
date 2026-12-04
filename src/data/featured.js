import { ASSETS } from "@/data/assets";

/**
 * Five records shown as an editorial feature rather than shop stock.
 * `crop` is the aspect ratio of the sleeve-and-vinyl artwork inside the supplied
 * image, measured from the file: the artwork sits on the left, so the box keeps
 * its own proportions and the artwork is anchored left, never distorted.
 */
export const FEATURED = [
  {
    id: "rumours",
    cat: "JNK-F1",
    price: 36,
    format: "LP · featured selection",
    label: "Essential listening / 01",
    artist: "Fleetwood Mac",
    title: "Rumours",
    year: 1977,
    genre: "Soft Rock",
    crop: 1.352,
    image: ASSETS.rumours,
    columns: "md:grid-cols-[42%_1fr]",
    note:
      "Made by five people who could barely stand to be in the same room, and still the most generous record in the shop. Every song on it is a rumour about someone else in the band.",
  },
  {
    id: "disintegration",
    cat: "JNK-F2",
    price: 34,
    format: "LP · featured selection",
    label: "Essential listening / 02",
    artist: "The Cure",
    title: "Disintegration",
    year: 1989,
    genre: "Post-Punk / Alternative",
    crop: 1.327,
    image: ASSETS.disintegration,
    columns: "md:grid-cols-[46%_1fr]",
    note:
      "Written as if the band might not survive it. Long, waterlogged songs that treat despair as a production value rather than a mood.",
  },
  {
    id: "paranoid",
    cat: "JNK-F3",
    price: 32,
    format: "LP · featured selection",
    label: "Essential listening / 03",
    artist: "Black Sabbath",
    title: "Paranoid",
    year: 1970,
    genre: "Heavy Metal",
    crop: 1.334,
    image: ASSETS.paranoid,
    columns: "md:grid-cols-[40%_1fr]",
    note:
      "Two days of studio time and a whole genre's blueprint. War, dread and a riff that still starts arguments in guitar shops fifty years later.",
  },
  {
    id: "definitely-maybe",
    cat: "JNK-F4",
    price: 35,
    format: "LP · featured selection",
    label: "Essential listening / 04",
    artist: "Oasis",
    title: "Definitely Maybe",
    year: 1994,
    genre: "Britpop",
    crop: 1.321,
    image: ASSETS.definitelyMaybe,
    columns: "md:grid-cols-[45%_1fr]",
    note:
      "Five lads from Burnage who believed they were the best band in the world, and for about eighteen months they were right. The debut is all nerve and borrowed riffs.",
  },
  {
    id: "in-utero",
    cat: "JNK-F5",
    price: 33,
    format: "LP · featured selection",
    label: "Essential listening / 05",
    artist: "Nirvana",
    title: "In Utero",
    year: 1993,
    genre: "Grunge / Alternative Rock",
    crop: 1.342,
    image: ASSETS.inUtero,
    columns: "md:grid-cols-[43%_1fr]",
    note:
      "The record made after becoming the biggest band on earth: abrasive, spiteful and deliberately hard to love, as if the success had to be punished.",
  },
];