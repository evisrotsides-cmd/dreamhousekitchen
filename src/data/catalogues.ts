/**
 * One entry per catalogue, in the order shown on the collections page.
 *
 * To add a catalogue later:
 * 1. Append an object here. `id` is the folder name under public/images/.
 * 2. Put photographs in public/images/<id>/.
 * 3. Append collections that use this `id` in src/data/collections.ts.
 */

export interface Catalogue {
  id: string;
  /** Name used on the site. */
  title: string;
  /** Title printed on the catalogue cover. */
  sourceTitle: string;
  /** What a visitor should know about where the photographs come from. */
  sourceNote: string;
}

export const catalogues: Catalogue[] = [
  {
    id: "kitchen-a",
    title: "Kitchen Series A",
    sourceTitle: "橱柜系列A / KITCHEN",
    sourceNote:
      "The cover prints 橱柜系列A / KITCHEN, with the DK house monogram, 德卡斯 and the word DREAMHOUSE.",
  },
  {
    id: "kitchen-b",
    title: "Kitchen Series B",
    sourceTitle: "橱柜系列B / KITCHEN",
    sourceNote:
      "The cover prints 橱柜系列B / KITCHEN. The English line on the cover is KITCHEN.",
  },
  {
    id: "high-end-a",
    title: "High-End Custom Kitchens A",
    sourceTitle: "高端橱柜特辑 A",
    sourceNote:
      "The cover prints HIGH-END KITCHEN CUSTOM and 高端橱柜特辑 A.",
  },
  {
    id: "high-end-b",
    title: "High-End Custom Kitchens B",
    sourceTitle: "高端橱柜特辑 B",
    sourceNote:
      "The cover prints HIGH-END KITCHEN CUSTOM and 高端橱柜特辑 B.",
  },
  {
    id: "high-end-c",
    title: "High-End Custom Kitchens C",
    sourceTitle: "高端橱柜特辑 C",
    sourceNote:
      "The cover prints HIGH-END KITCHEN CUSTOM and 高端橱柜特辑 C.",
  },
];

export function catalogueById(id: string) {
  const found = catalogues.find((catalogue) => catalogue.id === id);
  if (!found) {
    throw new Error(
      `No catalogue with id "${id}". Add it to src/data/catalogues.ts.`,
    );
  }
  return found;
}
