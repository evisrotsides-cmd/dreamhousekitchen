/**
 * Company facts and anything still waiting on the owner.
 * Search the project for "TBC" or "to be confirmed" to find every placeholder.
 *
 * Confirmed: English name Dream House, the Guangzhou address, and the telephone.
 * Email, WhatsApp and social links are still unconfirmed. The telephone is not a WhatsApp number.
 *
 * To add kitchens, edit src/data/catalogues.ts and src/data/collections.ts.
 */

export const brand = {
  en: "Dream House",
  zh: "德卡斯",
  /** Short mark printed inside the house monogram on the catalogue cover. */
  monogram: "DK",
} as const;

export const contacts = {
  email: "[Email address – to be confirmed]",
  phoneDisplay: "+86 182 0067 5111",
  phoneTel: "+8618200675111",
  whatsapp: "[WhatsApp – TBC]",
  social: "[Social links – TBC]",
  address: "No. 2-2, Nan'an Road, Liwan District, Guangzhou, China",
} as const;

/** Public site origin. Updated after the free host assigns an address. */
export const siteUrl = "https://dreamhouse-kitchens.surge.sh";

export const seo = {
  title: "Dream House · Kitchen cabinets",
  description:
    "Dream House (德卡斯) kitchen cabinets. Photographs from the Kitchen A catalogue, 橱柜系列A / KITCHEN.",
} as const;

export function contactIsPlaceholder(value: string) {
  return value.includes("[") || /TBC|to be confirmed/i.test(value);
}
