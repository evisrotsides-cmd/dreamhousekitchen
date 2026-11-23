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

/** Preview builds set SITE_PREVIEW=1. They are not the public site. */
export const isPreview = process.env.SITE_PREVIEW === "1";

export const siteUrl = isPreview
  ? "https://dreamhouse-kitchens-preview.surge.sh"
  : "https://dreamhouse-kitchens.surge.sh";

export const seo = {
  title: "Custom kitchen cabinets in Guangzhou | Dream House",
  description:
    "Dream House (德卡斯) is a kitchen cabinet manufacturer in Guangzhou, China. Custom kitchens, made exactly your way, with the latest technology, at the best price.",
} as const;

export const heroImage = {
  src: "/images/hero/a-p040.jpg",
  alt: "Dark wood kitchen with a bronze island, sage-green stools, a lit glass cabinet and garden doors.",
  width: 1800,
  height: 1013,
} as const;

export function contactIsPlaceholder(value: string) {
  return value.includes("[") || /TBC|to be confirmed/i.test(value);
}
