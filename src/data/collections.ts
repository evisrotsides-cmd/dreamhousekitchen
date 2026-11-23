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
  {
    slug: "kb-warm-oak-slat",
    name: "Warm Oak Slat Island",
    catalogueId: "kitchen-b",
    featured: true,
    pageStart: 2,
    pageEnd: 8,
    summary: "A light-oak island with horizontal slats, a pale worktop and garden glazing.",
    description: "The island and bases are light oak, slatted horizontally, under a pale stone-look worktop. A wood stool and an indoor tree sit in the room, and the glazing looks onto a garden. One photograph shows a drawer interior.",
    images: [
      {
        file: "c2-p002.jpg",
        page: 2,
        alt: "Light-oak slatted island, a pale worktop, a wood stool and garden glazing.",
      },
      {
        file: "c2-p003.jpg",
        page: 3,
        alt: "Another view of the slatted oak island and pale worktop.",
      },
      {
        file: "c2-p007.jpg",
        page: 7,
        alt: "The oak kitchen with the indoor tree and garden windows.",
      },
    ],
  },
  {
    slug: "kb-greige-glass-cabinets",
    name: "Greige Slabs & Glass Cabinets",
    catalogueId: "kitchen-b",
    pageStart: 9,
    pageEnd: 24,
    summary: "Pale greige slabs, open oak shelves and black-framed glass cabinets.",
    description: "Bases and the island are pale greige or off-white slabs. Open light-oak shelves and black-framed glass cabinets line the walls. Some views include a long stone-look island and a wood breakfast-bar top.",
    images: [
      {
        file: "c2-p010.jpg",
        page: 10,
        alt: "Pale greige kitchen with open oak shelves and black-framed glass cabinets.",
      },
      {
        file: "c2-p015.jpg",
        page: 15,
        alt: "Long stone-look island in the greige kitchen.",
      },
      {
        file: "c2-p017.jpg",
        page: 17,
        alt: "Open light-oak shelving beside pale slab cabinets.",
      },
      {
        file: "c2-p022.jpg",
        page: 22,
        alt: "A further view of the greige slabs and glass cabinet wall.",
      },
    ],
  },
  {
    slug: "kb-charcoal-cream-stone",
    name: "Charcoal, Cream & Veined Stone",
    catalogueId: "kitchen-b",
    pageStart: 25,
    pageEnd: 28,
    summary: "Dark bases, a cream peninsula and a veined splashback, with bar stools.",
    description: "Dark wood-look or charcoal bases sit under a cream island or peninsula. The splashback is veined, marble-like stone, and bar stools stand at the open end.",
    images: [
      {
        file: "c2-p025.jpg",
        page: 25,
        alt: "Dark bases, a cream peninsula, a veined splashback and bar stools.",
      },
      {
        file: "c2-p026.jpg",
        page: 26,
        alt: "The same two-tone kitchen from the other side.",
      },
    ],
  },
  {
    slug: "kb-moulded-gold-display",
    name: "Moulded Walls & Gold Display",
    catalogueId: "kitchen-b",
    pageStart: 29,
    pageEnd: 32,
    summary: "A dining room with cream moulded walls and tall warm display cabinets.",
    description: "Cream moulded wall panelling surrounds a long dark table and chairs, under a branching chandelier. Floor-to-ceiling cabinets are gold-toned or warm wood. Another view takes in the living and dining space together.",
    images: [
      {
        file: "c2-p029.jpg",
        page: 29,
        alt: "Dining room with cream moulded walls, a dark table and a branching chandelier.",
      },
      {
        file: "c2-p030.jpg",
        page: 30,
        alt: "Floor-to-ceiling gold-toned or warm-wood display cabinets.",
      },
    ],
  },
  {
    slug: "kb-walnut-marble-lake",
    name: "Walnut, White Marble & Lake",
    catalogueId: "kitchen-b",
    pageStart: 33,
    pageEnd: 52,
    summary: "Dark walnut cabinets, a white marble-look island and a view toward water.",
    description: "Vertical-grain walnut cabinets stand with a white marble-look waterfall island and a matching chimney-style hood. A gold-tone tap, built-in ovens and a glass-front wine cabinet appear in the room, on a herringbone wood floor. Later views show the dining area and the open-plan living room.",
    images: [
      {
        file: "c2-p033.jpg",
        page: 33,
        alt: "Walnut cabinets and a white marble-look island with a lake or landscape beyond.",
      },
      {
        file: "c2-p034.jpg",
        page: 34,
        alt: "The marble-look island and chimney-style hood.",
      },
      {
        file: "c2-p041.jpg",
        page: 41,
        alt: "Dining area in the same walnut and marble kitchen.",
      },
      {
        file: "c2-p049.jpg",
        page: 49,
        alt: "Walnut island with stools.",
      },
    ],
  },
  {
    slug: "kb-matte-black-island",
    name: "Matte Black Island",
    catalogueId: "kitchen-b",
    pageStart: 53,
    pageEnd: 60,
    summary: "Matte black slab runs under a dark or slatted ceiling.",
    description: "The island and the cabinet runs are matte black or very dark grey slabs. The ceiling is dark or slatted, and a coloured artwork hangs in one view. A close photograph shows a dark textured door face.",
    images: [
      {
        file: "c2-p053.jpg",
        page: 53,
        alt: "Matte black island under a dark ceiling.",
      },
      {
        file: "c2-p054.jpg",
        page: 54,
        alt: "Dark slab run in the same kitchen.",
      },
      {
        file: "c2-p059.jpg",
        page: 59,
        alt: "Wider view of the black kitchen and its artwork.",
      },
    ],
  },
  {
    slug: "kb-light-oak-pale-stone",
    name: "Light Oak & Pale Stone",
    catalogueId: "kitchen-b",
    pageStart: 61,
    pageEnd: 70,
    summary: "Light-oak cladding, a pale stone-look island and a wine pantry.",
    description: "Walls and cabinets are clad in light oak, with white wall cupboards and a pale stone-look island. Pull-out wine racks and a tall pantry are shown open.",
    images: [
      {
        file: "c2-p061.jpg",
        page: 61,
        alt: "Light-oak wall cladding and a pale stone-look island.",
      },
      {
        file: "c2-p062.jpg",
        page: 62,
        alt: "White wall cupboards beside the oak cladding.",
      },
      {
        file: "c2-p067.jpg",
        page: 67,
        alt: "Pull-out wine racks in the oak kitchen.",
      },
    ],
  },
  {
    slug: "kb-terracotta-white-slabs",
    name: "Terracotta Island & White Slabs",
    catalogueId: "kitchen-b",
    pageStart: 71,
    pageEnd: 80,
    summary: "A warm terracotta or oak island with black stools, and white slab cabinets.",
    description: "The island is a warm terracotta or oak tone, with black stools, white slab wall and base cabinets, and garden windows. Other photographs are close views of the white doors: a lift-up wall cabinet, a corner carousel, a glassware cupboard and a pull-out pantry.",
    images: [
      {
        file: "c2-p071.jpg",
        page: 71,
        alt: "Terracotta or oak island, black stools and white slab cabinets.",
      },
      {
        file: "c2-p073.jpg",
        page: 73,
        alt: "Garden windows beside the white slab run.",
      },
    ],
  },
  {
    slug: "kb-pale-handleless-greige",
    name: "Pale Handleless Greige",
    catalogueId: "kitchen-b",
    pageStart: 81,
    pageEnd: 97,
    summary: "Handleless pale greige slabs, a stone-look island and large landscape windows.",
    description: "Cabinets are handleless pale greige or white slabs. A stone-look island sits among large landscape windows, some of them used as a splashback, with black bar stools. One view includes a living wall and a screen.",
    images: [
      {
        file: "c2-p082.jpg",
        page: 82,
        alt: "Handleless pale greige kitchen and a stone-look island.",
      },
      {
        file: "c2-p090.jpg",
        page: 90,
        alt: "Large landscape windows in the pale kitchen.",
      },
      {
        file: "c2-p092.jpg",
        page: 92,
        alt: "Black bar stools at the pale island.",
      },
    ],
  },
  {
    slug: "kb-glass-dark-wood",
    name: "Black-Framed Glass & Dark Wood",
    catalogueId: "kitchen-b",
    pageStart: 98,
    pageEnd: 112,
    summary: "Black-framed glass cabinets, then a darker wood kitchen with a long dining table.",
    description: "The first photographs are black-framed glass display cabinets in a light kitchen. The later ones are a darker horizontal-grain wood kitchen with built-in ovens and a long dining table, plus close views of wood, stone and drawers. The catalogue does not say whether these are one project.",
    images: [
      {
        file: "c2-p098.jpg",
        page: 98,
        alt: "Black-framed glass display cabinets in a light kitchen.",
      },
      {
        file: "c2-p101.jpg",
        page: 101,
        alt: "Darker horizontal-grain wood kitchen with built-in ovens.",
      },
      {
        file: "c2-p102.jpg",
        page: 102,
        alt: "Long dining table in the dark wood kitchen.",
      },
    ],
  },
  {
    slug: "kb-grey-handleless",
    name: "Grey Handleless Island",
    catalogueId: "kitchen-b",
    pageStart: 113,
    pageEnd: 120,
    summary: "Mid-grey handleless slabs, an island with dark stools and lit open shelves.",
    description: "Cabinets are grey slab doors without handles. An island has dark stools, open shelves are lit, and other views show drawers, appliances and a sink run.",
    images: [
      {
        file: "c2-p114.jpg",
        page: 114,
        alt: "Grey handleless island with dark stools.",
      },
      {
        file: "c2-p115.jpg",
        page: 115,
        alt: "Lit open shelving in the grey kitchen.",
      },
    ],
  },
  {
    slug: "hea-rustic-timber",
    name: "Rustic Timber & Stone",
    catalogueId: "high-end-a",
    featured: true,
    pageStart: 2,
    pageEnd: 7,
    summary: "Heavy timber cabinets in a stone-walled room, with a green accent and a fireplace.",
    description: "Timber cabinets sit against stone walls, with a landscape view, red chairs and a round wood table. A green cabinet or island is the accent, and one view includes a living area with a fireplace.",
    images: [
      {
        file: "c4-p002.jpg",
        page: 2,
        alt: "Heavy timber kitchen against stone walls, with a landscape view.",
      },
      {
        file: "c4-p003.jpg",
        page: 3,
        alt: "Living area with a fireplace beside the timber kitchen.",
      },
      {
        file: "c4-p007.jpg",
        page: 7,
        alt: "Round wood table, red chairs and a green cabinet accent.",
      },
    ],
  },
  {
    slug: "hea-oak-woven-pendants",
    name: "Light Oak & Woven Pendants",
    catalogueId: "high-end-a",
    pageStart: 8,
    pageEnd: 15,
    summary: "Light-oak cabinets, woven globe pendants and a gold-tone tap.",
    description: "Cabinets and the island are light oak, with woven or rattan globe pendants, a light stone worktop and a gold-tone tap. Slatted blinds cover the windows. Some views add dark glass wall cabinets and lit bottle shelves.",
    images: [
      {
        file: "c4-p008.jpg",
        page: 8,
        alt: "Light-oak kitchen with woven globe pendants.",
      },
      {
        file: "c4-p011.jpg",
        page: 11,
        alt: "Gold-tone tap and a light stone worktop on the oak island.",
      },
      {
        file: "c4-p012.jpg",
        page: 12,
        alt: "Slatted blinds beside the light-oak cabinets.",
      },
    ],
  },
  {
    slug: "hea-oak-wine-wall",
    name: "Light Oak & Dark Wine Wall",
    catalogueId: "high-end-a",
    pageStart: 16,
    pageEnd: 21,
    summary: "Light-oak runs facing a dark-grey tall wall with a lit wine display.",
    description: "Light-oak side runs and an island with stools face a floor-to-ceiling dark-grey wall. The wall includes a lit wine display, shown with doors open and closed.",
    images: [
      {
        file: "c4-p016.jpg",
        page: 16,
        alt: "Light-oak island facing a dark-grey tall wall.",
      },
      {
        file: "c4-p019.jpg",
        page: 19,
        alt: "Lit wine display in the dark-grey wall.",
      },
      {
        file: "c4-p021.jpg",
        page: 21,
        alt: "Stone-look hood or island block in the oak kitchen.",
      },
    ],
  },
  {
    slug: "hea-pale-island",
    name: "Pale Island & Light Oak",
    catalogueId: "high-end-a",
    pageStart: 22,
    pageEnd: 26,
    summary: "A pale stone or white island with light-oak or white cabinets.",
    description: "The island is pale stone or white. Side cabinets are light oak or white, a dining table sits nearby, and a doorway opens to a tall oven or pantry run.",
    images: [
      {
        file: "c4-p023.jpg",
        page: 23,
        alt: "Pale island and light side cabinets.",
      },
      {
        file: "c4-p025.jpg",
        page: 25,
        alt: "Dining table in the pale oak kitchen.",
      },
    ],
  },
  {
    slug: "hea-rust-sage-islands",
    name: "Wood with Rust and Sage Islands",
    catalogueId: "high-end-a",
    pageStart: 27,
    pageEnd: 34,
    summary: "Wood cabinets in a windowed room, with a rust-red island and a sage one.",
    description: "Wood cabinets fill a large windowed volume. Some views show a rust-red ribbed or slab island, others a sage or muted-green worktop or island, and one looks out to planting. The catalogue does not name these as separate colourways.",
    images: [
      {
        file: "c4-p029.jpg",
        page: 29,
        alt: "Wood kitchen with a rust-red island.",
      },
      {
        file: "c4-p031.jpg",
        page: 31,
        alt: "Another view of the rust-red island.",
      },
      {
        file: "c4-p033.jpg",
        page: 33,
        alt: "Garden-side view of the wood kitchen.",
      },
    ],
  },
  {
    slug: "hea-oak-sage-pantry",
    name: "Oak, Sage & Arched Pantry",
    catalogueId: "high-end-a",
    pageStart: 39,
    pageEnd: 48,
    summary: "Light-oak shelves, a sage island and an arched opening to a pantry.",
    description: "Light-oak cabinets and open shelves stand with a sage or mint-green island. A metal rail with hooks hangs nearby, the splash and worktop are white, and an arched opening leads to a pantry.",
    images: [
      {
        file: "c4-p040.jpg",
        page: 40,
        alt: "Light-oak cabinets and a sage island.",
      },
      {
        file: "c4-p042.jpg",
        page: 42,
        alt: "Metal rail with hooks beside the oak shelves.",
      },
      {
        file: "c4-p047.jpg",
        page: 47,
        alt: "Arched opening into the pantry.",
      },
    ],
  },
  {
    slug: "hea-green-marble",
    name: "Green Marble",
    catalogueId: "high-end-a",
    pageStart: 49,
    pageEnd: 51,
    summary: "Cabinets and an island paired with green marble-like stone.",
    description: "The cabinets and island are clad in, or set tightly against, green marble-like stone, along a window run.",
    images: [
      {
        file: "c4-p049.jpg",
        page: 49,
        alt: "Green marble-like stone across the cabinets and island.",
      },
      {
        file: "c4-p050.jpg",
        page: 50,
        alt: "Window run in the green stone kitchen.",
      },
    ],
  },
  {
    slug: "hea-oak-pale-stone",
    name: "Light Oak & Pale Stone",
    catalogueId: "high-end-a",
    pageStart: 52,
    pageEnd: 60,
    summary: "Light-oak slabs, pale stone worktops and a long island toward the garden.",
    description: "Light-oak slab cabinets and pale stone worktops make a long island with stools. The floor is concrete-like, and the views run toward the garden.",
    images: [
      {
        file: "c4-p054.jpg",
        page: 54,
        alt: "Long light-oak island and pale stone worktop.",
      },
      {
        file: "c4-p057.jpg",
        page: 57,
        alt: "Gallery view of the oak kitchen toward the garden.",
      },
      {
        file: "c4-p060.jpg",
        page: 60,
        alt: "Stools along the pale stone island.",
      },
    ],
  },
  {
    slug: "hea-walnut-brass",
    name: "Dark Walnut & Brass",
    catalogueId: "high-end-a",
    pageStart: 61,
    pageEnd: 77,
    summary: "Dark walnut cabinets, a brass-coloured mixer and lit glass-front cabinets.",
    description: "Vertical-grain walnut cabinets, a brass or champagne mixer and lit glass-front cabinets run through this sequence. Some drawers have slim horizontal gold-tone reveals. Built-in ovens, a stone-look worktop and garden glazing appear along the way.",
    images: [
      {
        file: "c4-p063.jpg",
        page: 63,
        alt: "Dark walnut cabinets and a brass-coloured mixer.",
      },
      {
        file: "c4-p068.jpg",
        page: 68,
        alt: "Lit glass-front cabinets in the walnut kitchen.",
      },
      {
        file: "c4-p070.jpg",
        page: 70,
        alt: "Garden glazing beside the walnut run.",
      },
    ],
  },
  {
    slug: "hea-walnut-white-brass",
    name: "Walnut Bases & White Uppers",
    catalogueId: "high-end-a",
    pageStart: 78,
    pageEnd: 83,
    summary: "Medium walnut bases with brass-tone handles, and white wall cabinets.",
    description: "The bases are medium walnut with long brass-tone handles. Wall cabinets and the hood are white, the worktop is pale stone, and a dining table sits in the room.",
    images: [
      {
        file: "c4-p078.jpg",
        page: 78,
        alt: "Walnut bases, white wall cabinets and brass-tone handles.",
      },
      {
        file: "c4-p079.jpg",
        page: 79,
        alt: "Dining table beside the walnut and white kitchen.",
      },
    ],
  },
  {
    slug: "hea-walnut-grid-ceiling",
    name: "Walnut Grid & Slat Ceiling",
    catalogueId: "high-end-a",
    pageStart: 84,
    pageEnd: 94,
    summary: "Walnut cabinets with a grid front, under a slatted wood ceiling.",
    description: "Walnut doors have a grid or framed front. The ceiling is slatted wood, the splash is marble-like, and slatted or reeded screens appear in some views.",
    images: [
      {
        file: "c4-p086.jpg",
        page: 86,
        alt: "Walnut grid-front cabinets and a slatted screen.",
      },
      {
        file: "c4-p089.jpg",
        page: 89,
        alt: "Slatted wood ceiling over the walnut kitchen.",
      },
      {
        file: "c4-p090.jpg",
        page: 90,
        alt: "Marble-like splash and reeded screen.",
      },
    ],
  },
  {
    slug: "hea-greige-walnut-lattice",
    name: "Greige Talls & Walnut Lattice",
    catalogueId: "high-end-a",
    pageStart: 95,
    pageEnd: 102,
    summary: "Greige tall cabinets beside walnut cupboards with a lattice front.",
    description: "Greige or taupe tall cabinets stand next to walnut wall cupboards with a lattice or perforated grid. The splash looks like terrazzo, and a dining table is in the room.",
    images: [
      {
        file: "c4-p096.jpg",
        page: 96,
        alt: "Greige tall cabinets and walnut lattice wall cupboards.",
      },
      {
        file: "c4-p098.jpg",
        page: 98,
        alt: "Terrazzo-like splash beside the walnut lattice.",
      },
      {
        file: "c4-p102.jpg",
        page: 102,
        alt: "Dining table in the greige and walnut kitchen.",
      },
    ],
  },
  {
    slug: "hea-low-oak-island",
    name: "Low Oak Island",
    catalogueId: "high-end-a",
    pageStart: 103,
    pageEnd: 111,
    summary: "A low light-oak island with open cubbies and a stone worktop.",
    description: "The island is low and furniture-like, in light oak, with open cubbies and a stone worktop. Close views show a chrome tap, a built-in oven and the wood grain.",
    images: [
      {
        file: "c4-p103.jpg",
        page: 103,
        alt: "Low light-oak island with open cubbies and a stone worktop.",
      },
      {
        file: "c4-p104.jpg",
        page: 104,
        alt: "Close view of the oak island and its cubbies.",
      },
    ],
  },
  {
    slug: "heb-wood-checkerboard",
    name: "Wood, Checkerboard & Terracotta",
    catalogueId: "high-end-b",
    featured: true,
    pageStart: 2,
    pageEnd: 18,
    summary: "Warm wood cabinets, a black-and-white checkerboard floor and a terracotta island top.",
    description: "Wood cabinets stand on a black-and-white checkerboard floor. The island top is terracotta or red tile, with white globe pendants, black stools and garden glazing. A lift-up wall cabinet is shown open.",
    images: [
      {
        file: "c3-p002.jpg",
        page: 2,
        alt: "Wood kitchen, checkerboard floor and a terracotta island top.",
      },
      {
        file: "c3-p007.jpg",
        page: 7,
        alt: "White globe pendants and black stools in the wood kitchen.",
      },
      {
        file: "c3-p013.jpg",
        page: 13,
        alt: "Garden glazing beside the checkerboard floor.",
      },
    ],
  },
  {
    slug: "heb-dark-wood-arch",
    name: "Dark Wood & Arched Opening",
    catalogueId: "high-end-b",
    pageStart: 19,
    pageEnd: 25,
    summary: "Dark brown wood cabinets, a dining table and an arched doorway.",
    description: "Dark brown wood cabinets surround a dining table. An arched doorway and a linear pendant sit against cream walls.",
    images: [
      {
        file: "c3-p019.jpg",
        page: 19,
        alt: "Dark wood dining kitchen and an arched doorway.",
      },
      {
        file: "c3-p022.jpg",
        page: 22,
        alt: "Linear pendant over the dining table.",
      },
      {
        file: "c3-p025.jpg",
        page: 25,
        alt: "Cream walls and dark wood cabinets.",
      },
    ],
  },
  {
    slug: "heb-cream-terracotta-niche",
    name: "Cream Kitchen & Terracotta Niche",
    catalogueId: "high-end-b",
    pageStart: 26,
    pageEnd: 30,
    summary: "Cream cabinets, a pale island and an arched, back-lit terracotta niche.",
    description: "Tall and mid cabinets are cream or off-white, with a pale island. An arched niche is back-lit and terracotta or brick-like. An under-counter wine fridge shows a blue interior light, and the stools are green.",
    images: [
      {
        file: "c3-p026.jpg",
        page: 26,
        alt: "Cream kitchen with green stools and an arched terracotta niche.",
      },
      {
        file: "c3-p029.jpg",
        page: 29,
        alt: "The back-lit niche and pale island.",
      },
    ],
  },
  {
    slug: "heb-dusty-pink-wood",
    name: "Dusty Pink & Wood Island",
    catalogueId: "high-end-b",
    pageStart: 31,
    pageEnd: 38,
    summary: "Pink-beige walls, a light wood island and an adjacent living room.",
    description: "Walls are a warm pink-beige. The island and cabinets are light wood under a pale worktop. A living room with a dark sofa and a dining table open off the kitchen.",
    images: [
      {
        file: "c3-p031.jpg",
        page: 31,
        alt: "Light wood island against dusty pink walls.",
      },
      {
        file: "c3-p032.jpg",
        page: 32,
        alt: "Living room with a dark sofa beside the kitchen.",
      },
      {
        file: "c3-p038.jpg",
        page: 38,
        alt: "Dining table in the pink-walled room.",
      },
    ],
  },
  {
    slug: "heb-white-light-oak",
    name: "White & Light Oak",
    catalogueId: "high-end-b",
    pageStart: 39,
    pageEnd: 42,
    summary: "White slab cabinets, light-oak units and large windows.",
    description: "Bright white slab cabinets sit with light-oak mid or rear units. Large windows, a dining table and built-in ovens in a tall white run complete the views.",
    images: [
      {
        file: "c3-p039.jpg",
        page: 39,
        alt: "White slab cabinets and light oak, with large windows.",
      },
      {
        file: "c3-p042.jpg",
        page: 42,
        alt: "Built-in ovens in a tall white run.",
      },
    ],
  },
  {
    slug: "heb-oak-tea-niche",
    name: "Oak Tea Niche & Glass Talls",
    catalogueId: "high-end-b",
    pageStart: 43,
    pageEnd: 49,
    summary: "A recessed oak niche with a gold-tone tap, then white glass tall cabinets.",
    description: "A compact recessed oak niche has a pale stone shelf and a gold-tone tap. The following views are a brighter kitchen with white glass-front tall cabinets and a light-oak island. The catalogue does not say whether these are one project.",
    images: [
      {
        file: "c3-p044.jpg",
        page: 44,
        alt: "Recessed oak niche with a pale stone shelf and a gold-tone tap.",
      },
      {
        file: "c3-p048.jpg",
        page: 48,
        alt: "White glass-front tall cabinets.",
      },
      {
        file: "c3-p049.jpg",
        page: 49,
        alt: "Light-oak island in the brighter kitchen.",
      },
    ],
  },
  {
    slug: "heb-oak-cinnamon",
    name: "Oak Cladding & Cinnamon Bases",
    catalogueId: "high-end-b",
    pageStart: 50,
    pageEnd: 66,
    summary: "Light-oak wall cladding, cinnamon lower cabinets and a round pedestal table.",
    description: "Light oak clads the walls. Lower cabinets are brown or cinnamon under a dark worktop. A round table stands on a metal pedestal, with cane or rattan cantilever chairs. A window seat and a sliding or pocket door appear in the sequence.",
    images: [
      {
        file: "c3-p053.jpg",
        page: 53,
        alt: "Oak-clad walls, cinnamon bases and a round pedestal table.",
      },
      {
        file: "c3-p055.jpg",
        page: 55,
        alt: "Window seat in the oak and cinnamon kitchen.",
      },
      {
        file: "c3-p063.jpg",
        page: 63,
        alt: "Cane or rattan chairs at the round table.",
      },
    ],
  },
  {
    slug: "heb-pale-fluted-stone",
    name: "Pale Fluted Stone Island",
    catalogueId: "high-end-b",
    pageStart: 67,
    pageEnd: 70,
    summary: "Very light fluted or ribbed cabinets and a thick pale stone-look island.",
    description: "The cabinets are almost monochrome and very light, with a vertical fluted or ribbed face. The island is thick pale stone-like material, with black stools.",
    images: [
      {
        file: "c3-p067.jpg",
        page: 67,
        alt: "Pale fluted cabinets and a thick stone-look island.",
      },
      {
        file: "c3-p068.jpg",
        page: 68,
        alt: "Black stools at the pale fluted island.",
      },
    ],
  },
  {
    slug: "heb-dark-pavilion",
    name: "Dark Pavilion & Garden",
    catalogueId: "high-end-b",
    pageStart: 71,
    pageEnd: 74,
    summary: "A dark room with a concrete-look ceiling, a stone-topped island and garden glazing.",
    description: "The volume is dark, with a concrete-look ceiling. The island is dark with a lighter stone top and black stools, and the glazing is full height toward the garden.",
    images: [
      {
        file: "c3-p071.jpg",
        page: 71,
        alt: "Dark kitchen, concrete-look ceiling and garden glazing.",
      },
      {
        file: "c3-p073.jpg",
        page: 73,
        alt: "Stone top on the dark island, with black stools.",
      },
    ],
  },
  {
    slug: "heb-white-dining-kitchen",
    name: "White Dining Kitchen",
    catalogueId: "high-end-b",
    pageStart: 75,
    pageEnd: 76,
    summary: "White or greige cabinets, a dark round dining table and garden windows.",
    description: "Cabinets are white or greige. A dark round dining table sits on a wood floor, with garden windows behind.",
    images: [
      {
        file: "c3-p075.jpg",
        page: 75,
        alt: "White or greige cabinets and a dark round dining table.",
      },
      {
        file: "c3-p076.jpg",
        page: 76,
        alt: "Garden windows in the lighter dining kitchen.",
      },
    ],
  },
  {
    slug: "heb-dark-waterfall",
    name: "Dark Stone Waterfall Island",
    catalogueId: "high-end-b",
    pageStart: 77,
    pageEnd: 86,
    summary: "A dark grey kitchen and a veined dark-stone waterfall island.",
    description: "Grey or metallic slab cabinets surround a dark stone island with strong veining that falls at the ends. Drawer interiors and a cut-out view of the island are included.",
    images: [
      {
        file: "c3-p077.jpg",
        page: 77,
        alt: "Dark veined stone waterfall island.",
      },
      {
        file: "c3-p079.jpg",
        page: 79,
        alt: "Grey slab cabinets beside the dark island.",
      },
      {
        file: "c3-p084.jpg",
        page: 84,
        alt: "Cut-out view of the veined island.",
      },
    ],
  },
  {
    slug: "heb-sage-grid",
    name: "Sage Grid Fronts",
    catalogueId: "high-end-b",
    pageStart: 87,
    pageEnd: 92,
    summary: "Pale olive cabinets with a grid front, a dark worktop and a walnut interior.",
    description: "Pale olive or sage doors have a horizontal grid or mid-rail. The worktop is dark stone. An open interior is walnut, with wine-glass storage and drawers, and garden doors close the room.",
    images: [
      {
        file: "c3-p087.jpg",
        page: 87,
        alt: "Sage cabinets with a grid front and a dark worktop.",
      },
      {
        file: "c3-p089.jpg",
        page: 89,
        alt: "Walnut interior with wine-glass storage.",
      },
    ],
  },
  {
    slug: "heb-oak-green-stone",
    name: "Oak & Green Stone",
    catalogueId: "high-end-b",
    pageStart: 93,
    pageEnd: 99,
    summary: "Medium oak cabinets, a greenish stone worktop and cream walls.",
    description: "Cabinets show a medium oak grain, some with small knobs. The worktop and splash are greenish stone, the walls are cream, and a dark dining table and artwork sit in the room.",
    images: [
      {
        file: "c3-p093.jpg",
        page: 93,
        alt: "Medium oak cabinets and a greenish stone worktop.",
      },
      {
        file: "c3-p096.jpg",
        page: 96,
        alt: "Dark dining table against cream walls.",
      },
    ],
  },
  {
    slug: "heb-greige-black-top",
    name: "Greige Handleless & Black Top",
    catalogueId: "high-end-b",
    pageStart: 101,
    pageEnd: 108,
    summary: "Greige handleless cabinets, a black stone-look island and vertical blinds.",
    description: "One photograph is a close view of greige and light-oak slab door faces. The room itself is minimal greige handleless cabinets, a black stone-look island and worktop, light under the wall cabinets, a wood floor and vertical blinds.",
    images: [
      {
        file: "c3-p102.jpg",
        page: 102,
        alt: "Greige handleless cabinets and a black island.",
      },
      {
        file: "c3-p103.jpg",
        page: 103,
        alt: "Under-cabinet light on the black worktop.",
      },
      {
        file: "c3-p108.jpg",
        page: 108,
        alt: "Vertical blinds in the greige kitchen.",
      },
    ],
  },
  {
    slug: "hec-bookmatched-walnut",
    name: "Bookmatched Stone & Walnut",
    catalogueId: "high-end-c",
    featured: true,
    pageStart: 2,
    pageEnd: 9,
    summary: "Walnut cabinets and a strongly veined, bookmatched stone island.",
    description: "Walnut cabinets surround an island and splash of dramatically veined, bookmatched marble-like stone. A cylindrical metal hood and a sculptural wood stool are in the kitchen, and a dining table with cream chairs is in one view.",
    images: [
      {
        file: "c5-p002.jpg",
        page: 2,
        alt: "Bookmatched veined island and walnut cabinets.",
      },
      {
        file: "c5-p006.jpg",
        page: 6,
        alt: "Cylindrical metal hood over the veined stone.",
      },
      {
        file: "c5-p008.jpg",
        page: 8,
        alt: "Sculptural wood stool at the island.",
      },
    ],
  },
  {
    slug: "hec-fluted-oak-copper",
    name: "Fluted Oak & Copper Hoods",
    catalogueId: "high-end-c",
    pageStart: 10,
    pageEnd: 16,
    summary: "A curved, fluted oak island, two copper-toned hoods and an arched black nook.",
    description: "Light oak forms a curved island end with vertical flutes. Two hoods are copper- or bronze-toned pyramids or cones, over a white marble-like splash, with cream stools. An arched niche holds black cabinets and open shelves.",
    images: [
      {
        file: "c5-p010.jpg",
        page: 10,
        alt: "Curved fluted oak island and copper-toned hoods.",
      },
      {
        file: "c5-p011.jpg",
        page: 11,
        alt: "White marble-like splash and cream stools.",
      },
      {
        file: "c5-p016.jpg",
        page: 16,
        alt: "Arched niche with black cabinets and open shelves.",
      },
    ],
  },
  {
    slug: "hec-cream-moulded",
    name: "Cream Moulded & Marble",
    catalogueId: "high-end-c",
    pageStart: 17,
    pageEnd: 19,
    summary: "Cream cabinets, some moulded, with a marble-like island and glass pendants.",
    description: "Cabinets are cream or off-white, some with moulded or shaker-like faces. A marble-like island or table, glass pendants, wood stools and a patterned runner fill the views.",
    images: [
      {
        file: "c5-p017.jpg",
        page: 17,
        alt: "Cream moulded cabinets and glass pendants.",
      },
      {
        file: "c5-p018.jpg",
        page: 18,
        alt: "Marble-like island, wood stools and a patterned runner.",
      },
    ],
  },
  {
    slug: "hec-oak-black-uppers",
    name: "Oak Bases & Black Uppers",
    catalogueId: "high-end-c",
    pageStart: 20,
    pageEnd: 26,
    summary: "Light-oak bases, black wall cabinets and a herringbone floor.",
    description: "Base cabinets are light oak and wall cabinets are black, with a marble-like splash. Some views have a black worktop. A herringbone floor, tan dining chairs and white globe pendants appear in the room.",
    images: [
      {
        file: "c5-p020.jpg",
        page: 20,
        alt: "Oak bases and black wall cabinets.",
      },
      {
        file: "c5-p021.jpg",
        page: 21,
        alt: "Herringbone floor in the oak and black kitchen.",
      },
      {
        file: "c5-p023.jpg",
        page: 23,
        alt: "Tan dining chairs and white globe pendants.",
      },
    ],
  },
  {
    slug: "hec-walnut-taupe-shelves",
    name: "Walnut, Taupe & Lit Shelves",
    catalogueId: "high-end-c",
    pageStart: 27,
    pageEnd: 40,
    summary: "Dark walnut shelves with warm light, a taupe island and pale marble.",
    description: "Dark walnut tall cabinets and open shelves are lit from below. The island and bases are taupe or greige slabs. Worktop and splash are pale marble-like stone, with a copper- or bronze-tone tap and garden windows. One view is a thick wood breakfast bar.",
    images: [
      {
        file: "c5-p028.jpg",
        page: 28,
        alt: "Lit walnut open shelves and a taupe island.",
      },
      {
        file: "c5-p033.jpg",
        page: 33,
        alt: "Pale marble-like worktop and a warm-metal tap.",
      },
      {
        file: "c5-p035.jpg",
        page: 35,
        alt: "Garden windows beside the walnut and taupe kitchen.",
      },
    ],
  },
  {
    slug: "hec-taupe-vaulted",
    name: "Taupe Frames & Vaulted Ceiling",
    catalogueId: "high-end-c",
    pageStart: 41,
    pageEnd: 48,
    summary: "Taupe framed doors, walnut side runs and a vaulted ceiling.",
    description: "Doors are taupe or greige inset or framed panels, with walnut at the sides. The island is dark stone. The ceiling is vaulted or arched, with pendants, indoor plants and open lit shelves.",
    images: [
      {
        file: "c5-p041.jpg",
        page: 41,
        alt: "Taupe framed doors under a vaulted ceiling.",
      },
      {
        file: "c5-p042.jpg",
        page: 42,
        alt: "Walnut side run and a dark stone island.",
      },
      {
        file: "c5-p047.jpg",
        page: 47,
        alt: "Indoor plants and open lit shelving.",
      },
    ],
  },
  {
    slug: "hec-greige-pale-island",
    name: "Greige & Pale Stone Island",
    catalogueId: "high-end-c",
    pageStart: 49,
    pageEnd: 51,
    summary: "Soft greige cabinets and a pale stone-clad island.",
    description: "Cabinets are soft greige. The island is clad in pale stone, with light stools, and a lattice screen stands in the background of one view.",
    images: [
      {
        file: "c5-p049.jpg",
        page: 49,
        alt: "Greige cabinets and a pale stone-clad island.",
      },
      {
        file: "c5-p050.jpg",
        page: 50,
        alt: "Light stools at the pale stone island.",
      },
    ],
  },
  {
    slug: "hec-timber-beams",
    name: "Timber Beams & Hanging Pots",
    catalogueId: "high-end-c",
    pageStart: 52,
    pageEnd: 57,
    summary: "Exposed timber beams, hanging copper pots and a stone island.",
    description: "Timber beams cross the ceiling, with copper pots hanging beneath them. The island is stone or marble, wood cabinets line the walls, and a farm-style sink has a brass tap. Some views show a muted blue-green or ribbed island face.",
    images: [
      {
        file: "c5-p052.jpg",
        page: 52,
        alt: "Exposed beams and hanging copper pots over a stone island.",
      },
      {
        file: "c5-p055.jpg",
        page: 55,
        alt: "Wood cabinets and a farm-style sink.",
      },
      {
        file: "c5-p056.jpg",
        page: 56,
        alt: "Brass tap and the stone island.",
      },
    ],
  },
  {
    slug: "hec-cream-blue-marble",
    name: "Cream & Blue-Grey Marble",
    catalogueId: "high-end-c",
    pageStart: 58,
    pageEnd: 66,
    summary: "Cream cabinets and a strongly veined blue-grey marble splash.",
    description: "Cabinets are cream or off-white. The splash and island are strongly veined blue-grey marble-like stone, with brass- or black-tone taps. An adjacent living room, a decorative ceiling cornice and a dining area are in the sequence.",
    images: [
      {
        file: "c5-p058.jpg",
        page: 58,
        alt: "Cream cabinets and a blue-grey veined marble splash.",
      },
      {
        file: "c5-p062.jpg",
        page: 62,
        alt: "Living room opening off the cream kitchen.",
      },
      {
        file: "c5-p066.jpg",
        page: 66,
        alt: "Dining area under a decorative cornice.",
      },
    ],
  },
  {
    slug: "hec-peach-terrazzo",
    name: "White Dining & Peach Kitchen",
    catalogueId: "high-end-c",
    pageStart: 67,
    pageEnd: 73,
    summary: "A white dining room, then a peach handleless kitchen on a terrazzo-like floor.",
    description: "One view is a white dining room with cornice and artwork. The kitchen is peach or apricot and handleless, with a terrazzo-like floor, globe wall lights and a black metal open shelf.",
    images: [
      {
        file: "c5-p068.jpg",
        page: 68,
        alt: "Peach handleless kitchen and globe wall lights.",
      },
      {
        file: "c5-p071.jpg",
        page: 71,
        alt: "Terrazzo-like floor and a black metal open shelf.",
      },
    ],
  },
  {
    slug: "hec-greige-waterfall",
    name: "Greige, Walnut & Waterfall Island",
    catalogueId: "high-end-c",
    pageStart: 74,
    pageEnd: 78,
    summary: "Greige wall cabinets, walnut lowers and a white veined waterfall island.",
    description: "Wall cabinets are greige slabs. Lower units are walnut or mid-tone wood. The island is white marble-like stone with grey veining that falls at the ends, with black or tan stools, linear pendants, a white floor and garden doors.",
    images: [
      {
        file: "c5-p075.jpg",
        page: 75,
        alt: "White veined waterfall island and linear pendants.",
      },
      {
        file: "c5-p076.jpg",
        page: 76,
        alt: "Greige wall cabinets and walnut lower units.",
      },
      {
        file: "c5-p078.jpg",
        page: 78,
        alt: "Garden doors at the end of the kitchen.",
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
  const current = collections.find((collection) => collection.slug === slug);
  if (!current) return { previous: undefined, next: undefined };
  const series = collections.filter((collection) => collection.catalogueId === current.catalogueId);
  const index = series.findIndex((collection) => collection.slug === slug);
  return {
    previous: index > 0 ? series[index - 1] : undefined,
    next: index < series.length - 1 ? series[index + 1] : undefined,
  };
}
