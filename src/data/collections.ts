/**
 * All collection names and descriptions live in this file.
 * Rename anything here; the pages read only this list.
 *
 * To add a collection:
 * 1. Add its catalogue in src/data/catalogues.ts if it is a new book.
 * 2. Add pNNN.jpg files under public/images/<catalogueId>/.
 * 3. Append an object to `collections` below.
 *
 * `images[0]` is the hero. Describe only what is visible in the photographs.
 * `pageStart` / `pageEnd` are the catalogue pages grouped into this set.
 */

import imageMeta from "./image-meta.json";

export interface CollectionImage {
  /** Filename in public/images/<catalogueId>/, e.g. "p014.jpg". */
  file: string;
  page: number;
  alt: string;
}

export interface Collection {
  slug: string;
  name: string;
  catalogueId: string;
  summary: string;
  description: string;
  pageStart: number;
  pageEnd: number;
  featured?: boolean;
  images: CollectionImage[];
}

type Meta = Record<string, { w: number; h: number; page: number }>;

const meta = imageMeta as Meta;

export function imageSrc(catalogueId: string, file: string) {
  return `/images/${catalogueId}/${file}`;
}

export function imageSize(file: string) {
  const found = meta[file];
  return found ? { w: found.w, h: found.h } : { w: 1200, h: 800 };
}

export const collections: Collection[] = [
  {
    slug: "fluted-charcoal-champagne",
    name: "Fluted Charcoal & Champagne",
    catalogueId: "kitchen-a",
    featured: true,
    pageStart: 2,
    pageEnd: 13,
    summary:
      "A dark, vertically fluted island, grey stone and a champagne-coloured metal edge.",
    description:
      "Dark timber runs in fine vertical grooves around a curved island. The worktop is grey stone with a pale metal lip. A ring of light hangs above the island, and glass shelves in the background hold bottles. One view opens onto a round table in the same room.",
    images: [
      {
        file: "p004.jpg",
        page: 4,
        alt: "Curved dark fluted island with a grey stone top, a ring light above, and a tall window.",
      },
      {
        file: "p002.jpg",
        page: 2,
        alt: "Dark fluted island facing a lit wall of bottles, with chairs at the near end.",
      },
      {
        file: "p006.jpg",
        page: 6,
        alt: "Close view of the fluted island, grey stone top and a circular chandelier.",
      },
      {
        file: "p008.jpg",
        page: 8,
        alt: "Round table in the foreground and the dark fluted kitchen beyond.",
      },
    ],
  },
  {
    slug: "oak-reed-graphite",
    name: "Oak Reed & Graphite",
    catalogueId: "kitchen-a",
    featured: true,
    pageStart: 14,
    pageEnd: 30,
    summary:
      "Matte graphite cabinets beside a light oak reeded island and black stone.",
    description:
      "Slim dark-grey doors sit next to a light oak island cut with fine vertical reeds. Worktops are black stone. Drawers in the oak island are shown open, and a tall dark cabinet stands beside shelves of bottles lit from inside. A pale stone disc in a metal ring appears on one wall.",
    images: [
      {
        file: "p014.jpg",
        page: 14,
        alt: "Dark kitchen with light oak upper cabinets, a black island and three pendant lights.",
      },
      {
        file: "p019.jpg",
        page: 19,
        alt: "Oak reeded island with two drawers pulled open under a dark stone top.",
      },
      {
        file: "p026.jpg",
        page: 26,
        alt: "Oval oak island with a black stone top, seen against sheer curtains.",
      },
      {
        file: "p029.jpg",
        page: 29,
        alt: "Two islands, one light oak and one dark, with black chairs and a pale floor.",
      },
      {
        file: "p017.jpg",
        page: 17,
        alt: "Tall dark cabinet between lit glass shelves holding bottles.",
      },
    ],
  },
  {
    slug: "veined-bronze-marble",
    name: "Veined Bronze Marble",
    catalogueId: "kitchen-a",
    pageStart: 31,
    pageEnd: 38,
    summary:
      "Dark stone with gold-coloured veins, set in a brown, low-lit room.",
    description:
      "The island and the lower cabinets are wrapped in dark stone with gold-coloured veins. Walls are brown, the floor is near black, and a few brass-coloured stools sit beside the island. One photograph shows a drawer pulled from the veined end panel.",
    images: [
      {
        file: "p032.jpg",
        page: 32,
        alt: "Island wrapped in dark gold-veined stone, in a brown room with a dark floor.",
      },
      {
        file: "p034.jpg",
        page: 34,
        alt: "Side view of the veined-stone island against brown walls and a window.",
      },
      {
        file: "p035.jpg",
        page: 35,
        alt: "Open drawer beside a dark gold-veined stone panel.",
      },
      {
        file: "p038.jpg",
        page: 38,
        alt: "Corner of dark veined stone cabinets with a black worktop and a window.",
      },
    ],
  },
  {
    slug: "bronze-panel-sage",
    name: "Bronze Panel & Sage",
    catalogueId: "kitchen-a",
    pageStart: 39,
    pageEnd: 49,
    summary:
      "Dark upper cabinets, a bronze-toned island and sage-green seating.",
    description:
      "Upper cabinets are flat and dark. The island front is a warm bronze-brown panel under a black top, with a line of sage-green stools. The floor is pale stone and the room has tall glass doors. A round dark table sits in one of the views.",
    images: [
      {
        file: "p039.jpg",
        page: 39,
        alt: "Dark upper cabinets, a bronze island and a row of sage-green stools.",
      },
      {
        file: "p046.jpg",
        page: 46,
        alt: "Wider view of the bronze island, sage stools and tall windows.",
      },
      {
        file: "p043.jpg",
        page: 43,
        alt: "Round dark table with chairs, and the kitchen cabinets behind.",
      },
      {
        file: "p048.jpg",
        page: 48,
        alt: "Close row of sage-green stools along the dark island top.",
      },
    ],
  },
  {
    slug: "deep-green-fluted",
    name: "Deep Green Fluted",
    catalogueId: "kitchen-a",
    pageStart: 50,
    pageEnd: 59,
    summary:
      "Deep green fluted doors, a blue-green stone wall and slim metal pulls.",
    description:
      "Doors are a deep green, some of them cut into narrow vertical flutes. A blue-green stone panel fills the wall behind the counter, and open niches are lit. Metal pulls are a pale gold colour. One close view is only the fluted door and its long handle.",
    images: [
      {
        file: "p050.jpg",
        page: 50,
        alt: "Deep green kitchen with a blue-green stone wall and three stools.",
      },
      {
        file: "p052.jpg",
        page: 52,
        alt: "Green cabinet doors beside a lit niche displaying objects.",
      },
      {
        file: "p058.jpg",
        page: 58,
        alt: "Green fluted cabinets and a dark island, with lit glass shelves.",
      },
      {
        file: "p054.jpg",
        page: 54,
        alt: "Close view of a deep green fluted door and a long metal pull.",
      },
    ],
  },
  {
    slug: "blush-reed-burgundy-stone",
    name: "Blush Reed & Burgundy Stone",
    catalogueId: "kitchen-a",
    featured: true,
    pageStart: 60,
    pageEnd: 72,
    summary:
      "A blush reeded island under burgundy-veined stone, with deep green stools.",
    description:
      "The island and the tall doors are a pale blush tone, the island front reeded in fine vertical lines. The worktop and splashback are dark stone with burgundy and white veins. Stools are deep green. The floor is large pale tile, and one view looks down the length of the island toward glass doors.",
    images: [
      {
        file: "p060.jpg",
        page: 60,
        alt: "Blush island, burgundy-veined stone splashback and two deep green stools.",
      },
      {
        file: "p066.jpg",
        page: 66,
        alt: "Blush cabinet doors, a dining table and a linear pendant light.",
      },
      {
        file: "p067.jpg",
        page: 67,
        alt: "Overhead view of a veined stone island top with two green stools.",
      },
      {
        file: "p072.jpg",
        page: 72,
        alt: "Long blush island in a pale room with dark wood cabinets at the far end.",
      },
    ],
  },
  {
    slug: "walnut-white-panel",
    name: "Walnut, White Panel & Marble",
    catalogueId: "kitchen-a",
    featured: true,
    pageStart: 73,
    pageEnd: 90,
    summary:
      "White raised panels, a walnut island and a pale marble floor.",
    description:
      "White doors have a raised panel and slim metal pulls. The island and some wall panels are walnut. Floors are pale marble with grey veins. Green upholstered chairs sit at a dining table, and glass-fronted walnut cabinets show glassware. One view is from above a round table beside the island.",
    images: [
      {
        file: "p074.jpg",
        page: 74,
        alt: "Open room with white cabinets, a walnut island, marble floor and a sofa.",
      },
      {
        file: "p086.jpg",
        page: 86,
        alt: "Wide kitchen with white panel doors, walnut, marble floor and green chairs.",
      },
      {
        file: "p080.jpg",
        page: 80,
        alt: "Overhead view of a round table and a walnut island on marble.",
      },
      {
        file: "p087.jpg",
        page: 87,
        alt: "Dining table in front of tall glass-fronted wood cabinets.",
      },
    ],
  },
  {
    slug: "oak-white-island",
    name: "Oak, White Island & Speckled Stone",
    catalogueId: "kitchen-a",
    pageStart: 91,
    pageEnd: 97,
    summary:
      "A white island with a speckled stone top, and oak cabinets with glass doors.",
    description:
      "The island is white, with a thick speckled stone top. Wall cabinets are oak, some with glass doors and metal frames, and built-in ovens sit in the oak run. The floor is marble. One photograph looks down on the island; another shows the oak wall across an open living area.",
    images: [
      {
        file: "p095.jpg",
        page: 95,
        alt: "Oak cabinet wall, white island and a living area beyond.",
      },
      {
        file: "p091.jpg",
        page: 91,
        alt: "Overhead view of a white island with a speckled stone top.",
      },
      {
        file: "p096.jpg",
        page: 96,
        alt: "Oak wall of glass-fronted cabinets with metal frames.",
      },
      {
        file: "p094.jpg",
        page: 94,
        alt: "Built-in ovens set into an oak cabinet wall.",
      },
    ],
  },
  {
    slug: "pale-grey-light-oak",
    name: "Pale Grey & Light Oak",
    catalogueId: "kitchen-a",
    pageStart: 98,
    pageEnd: 111,
    summary:
      "Pale grey doors, light oak fluting and ribbed glass.",
    description:
      "Doors are a pale grey with long metal pulls. Oak appears as fluted panels on the island and inside lit cabinets. Some doors are ribbed glass. The island top is light stone, and one view shows a low oak bench projecting from a white stone island.",
    images: [
      {
        file: "p098.jpg",
        page: 98,
        alt: "Pale grey kitchen with a light oak island front and bar stools.",
      },
      {
        file: "p111.jpg",
        page: 111,
        alt: "White stone island with a light oak bench and three stools.",
      },
      {
        file: "p099.jpg",
        page: 99,
        alt: "End of an oak-fluted island beside pale grey cabinets.",
      },
      {
        file: "p104.jpg",
        page: 104,
        alt: "Cabinet with ribbed glass doors and a lit oak interior.",
      },
    ],
  },
  {
    slug: "muted-green-walnut",
    name: "Muted Green & Walnut",
    catalogueId: "kitchen-a",
    pageStart: 112,
    pageEnd: 122,
    summary:
      "Muted green wall panels, walnut doors and a dark wood island.",
    description:
      "The walls are framed in a muted green panel. Doors and the island are walnut; some doors show a chevron grain and open onto shelves of bottles. A glass chandelier hangs over a round table in one view, and a long metal pull crosses the island front.",
    images: [
      {
        file: "p120.jpg",
        page: 120,
        alt: "Muted green panels behind a dark wood island with a long metal pull.",
      },
      {
        file: "p112.jpg",
        page: 112,
        alt: "Green panelled wall, walnut island and a glass chandelier.",
      },
      {
        file: "p113.jpg",
        page: 113,
        alt: "Green cabinet door open to a shelf of bottles.",
      },
      {
        file: "p122.jpg",
        page: 122,
        alt: "Round table, green wall and walnut doors with a chevron grain.",
      },
    ],
  },
  {
    slug: "dark-walnut-white-marble",
    name: "Dark Walnut & White Marble",
    catalogueId: "kitchen-a",
    featured: true,
    pageStart: 123,
    pageEnd: 140,
    summary:
      "Dark walnut panels, thick white marble and a line of light under the shelves.",
    description:
      "Walls and the island base are dark walnut. Counters, the sink and the back panel are thick white stone with grey veins. A strip of light runs under the open shelf. A cluster of glass globes hangs in the long view of the room, and the sink is shown with a warm-metal tap.",
    images: [
      {
        file: "p123.jpg",
        page: 123,
        alt: "Long dark walnut kitchen with a white marble counter and a glass chandelier.",
      },
      {
        file: "p129.jpg",
        page: 129,
        alt: "White marble counter and shelf over a dark walnut base, with light underneath.",
      },
      {
        file: "p136.jpg",
        page: 136,
        alt: "Wide view of the walnut and white marble kitchen with a cluster of glass lights.",
      },
      {
        file: "p132.jpg",
        page: 132,
        alt: "White stone sink with a warm-metal tap.",
      },
    ],
  },
  {
    slug: "glass-oak-garden",
    name: "Glass, Oak & Garden",
    catalogueId: "kitchen-a",
    pageStart: 141,
    pageEnd: 148,
    summary:
      "Floor-to-ceiling glass, an oak ceiling and a stone island toward the garden.",
    description:
      "One long wall is glass, looking onto trees and a planted terrace. The ceiling is oak boards. The island has a pale stone top and a metal-finished base, with wood chairs nearby. An exterior photograph shows the same glass room from the garden.",
    images: [
      {
        file: "p144.jpg",
        page: 144,
        alt: "Stone island beside a full-height glass wall opening onto a garden.",
      },
      {
        file: "p141.jpg",
        page: 141,
        alt: "Island with a stone top under an oak ceiling, next to a glass wall.",
      },
      {
        file: "p143.jpg",
        page: 143,
        alt: "Dining tables in a glass-walled room with an oak ceiling.",
      },
      {
        file: "p148.jpg",
        page: 148,
        alt: "Exterior of a glass room set in planting, with the kitchen visible inside.",
      },
    ],
  },
  {
    slug: "wood-wall-pale-run",
    name: "Wood Wall & Pale Run",
    catalogueId: "kitchen-a",
    pageStart: 149,
    pageEnd: 152,
    summary:
      "A timber wall, pale cabinet runs and a dark slatted ceiling.",
    description:
      "One wall is full-height timber with long dark pulls. The cabinet runs are pale, under a dark slatted ceiling in one view and along a grey floor in another. Open shelves hold bowls, and a close view shows bread and vessels on a shelf.",
    images: [
      {
        file: "p149.jpg",
        page: 149,
        alt: "Pale island under a dark slatted ceiling, with a full-height timber wall.",
      },
      {
        file: "p150.jpg",
        page: 150,
        alt: "Two pale cabinet runs facing a wall of vertical timber.",
      },
      {
        file: "p152.jpg",
        page: 152,
        alt: "Open shelf with bread, a bowl and small vessels.",
      },
    ],
  },
  {
    slug: "stone-grey-shadow",
    name: "Stone Grey & Shadow",
    catalogueId: "kitchen-a",
    pageStart: 153,
    pageEnd: 160,
    summary:
      "Grey stone cabinets and a pale island, crossed by hard sunlight.",
    description:
      "Sun falls in hard stripes across grey stone cabinet fronts and a pale island. One counter is dark stone with a sink let into it. Open shelves sit at the end of the run, and the ceiling in these views is a dark grid.",
    images: [
      {
        file: "p157.jpg",
        page: 157,
        alt: "Grey cabinets in hard sunlight, with open shelves at the end of the run.",
      },
      {
        file: "p153.jpg",
        page: 153,
        alt: "Pale island in a bright room with a dark slatted ceiling.",
      },
      {
        file: "p155.jpg",
        page: 155,
        alt: "Dark stone counter with a sink, seen from above.",
      },
      {
        file: "p158.jpg",
        page: 158,
        alt: "Long run of grey slab cabinets under a strip of light.",
      },
    ],
  },
  {
    slug: "taupe-stone-amber-glass",
    name: "Taupe Stone & Amber Glass",
    catalogueId: "kitchen-a",
    pageStart: 161,
    pageEnd: 172,
    summary:
      "A taupe stone island under a wall of amber-lit glass cabinets.",
    description:
      "The island is taupe stone with light veins. Above the back counter, a long run of glass doors glows amber and shows rows of glassware. A fluted timber wall stands to one side. Another view of the same dark palette shows black stools and a black pendant over a fluted island front.",
    images: [
      {
        file: "p161.jpg",
        page: 161,
        alt: "Taupe stone island under a wall of amber-lit glass cabinets.",
      },
      {
        file: "p162.jpg",
        page: 162,
        alt: "Overhead view of the taupe island with sunlight across the floor.",
      },
      {
        file: "p163.jpg",
        page: 163,
        alt: "Side view of the island, a fluted timber wall and the lit glass cabinets.",
      },
      {
        file: "p171.jpg",
        page: 171,
        alt: "Dark kitchen with black stools, a black pendant and a fluted island front.",
      },
    ],
  },
  {
    slug: "grey-marble-wine-room",
    name: "Grey Marble & Wine Room",
    catalogueId: "kitchen-a",
    pageStart: 173,
    pageEnd: 188,
    summary:
      "A grey stone island and a glass room lined with timber wine shelves.",
    description:
      "The island is grey veined stone. Behind glass, a room is lined with timber shelves of bottles, lit warmly. Other views show the grey cabinet run, a stone counter beside open wine racks, and a tall timber door with a glass panel of bottles.",
    images: [
      {
        file: "p175.jpg",
        page: 175,
        alt: "Glass-enclosed room lined with lit timber shelves of bottles.",
      },
      {
        file: "p183.jpg",
        page: 183,
        alt: "Grey veined stone island with the wine shelves visible behind.",
      },
      {
        file: "p185.jpg",
        page: 185,
        alt: "Stone counter beside open timber and metal wine racks.",
      },
      {
        file: "p173.jpg",
        page: 173,
        alt: "Grey stone island and tall grey cabinets, with a marble block in the foreground.",
      },
    ],
  },
];

export function getCollection(slug: string) {
  return collections.find((collection) => collection.slug === slug);
}

export function featuredCollections() {
  return collections.filter((collection) => collection.featured);
}

export function collectionNeighbours(slug: string) {
  const index = collections.findIndex((collection) => collection.slug === slug);
  if (index < 0) return { previous: undefined, next: undefined };
  return {
    previous: index > 0 ? collections[index - 1] : undefined,
    next: index < collections.length - 1 ? collections[index + 1] : undefined,
  };
}
