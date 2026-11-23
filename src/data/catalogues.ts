/**
 * One entry per catalogue.
 *
 * To add a catalogue later:
 * 1. Append an object here. `id` is the folder name under public/images/.
 * 2. Put photographs in public/images/<id>/ as pNNN.jpg (NNN = catalogue page).
 * 3. Append collections that use this `id` in src/data/collections.ts.
 */

export interface Catalogue {
  id: string;
  /** Name used on the site. */
  title: string;
  /** Title printed on the catalogue cover, kept for reference. */
  sourceTitle: string;
  /** What a visitor should know about where the photographs come from. */
  sourceNote: string;
}

export const catalogues: Catalogue[] = [
  {
    id: "kitchen-a",
    title: "Kitchen A",
    sourceTitle: "橱柜系列A / KITCHEN",
    sourceNote:
      "Photographs from the Kitchen A catalogue. The cover prints 橱柜系列A / KITCHEN, with the DK house monogram, 德卡斯 and the word DREAMHOUSE.",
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
