# Dream House

English marketing site for Dream House (德卡斯), a kitchen cabinet manufacturer. The photographs are from the Kitchen A catalogue, whose cover is titled 橱柜系列A / KITCHEN.

## Run locally

```bash
npm install
npm run dev
```

The dev server prints a local URL. `npm run build` writes a static site to `dist/`, which any static host can serve.

## Edit content

Anything still waiting on the owner is in one file:

- `src/data/site.ts` — address, telephone, and the remaining placeholders (email, WhatsApp, social links). Search for `TBC` or `to be confirmed`. The English name is Dream House. The telephone is not a WhatsApp number.

Collection names and the text that describes each kitchen:

- `src/data/catalogues.ts` — one entry per catalogue, in display order. Add a book here first. The five catalogues are Kitchen Series A and B, then High-End Custom Kitchens A, B and C.
- `src/data/collections.ts` — every collection. Append an object. The first image is the hero. Put files in `public/images/<catalogueId>/` named `pNNN.jpg` (catalogue page number).

The site is English only. There is no language switcher. 德卡斯 and the printed catalogue title stay as names.

## Photographs

These JPEGs were rendered from the Kitchen A catalogue PDF, because the prepared `web-images` zip was not on the build machine. When the curated photographs arrive, replace the files in `public/images/kitchen-a/` (keep the `pNNN.jpg` names) or edit the list in `src/data/collections.ts`.

## Preview and production

Do not publish unapproved work to the public site.

- **Preview** (noindex, not for Google): `npm run deploy:preview` publishes to https://dreamhouse-kitchens-preview.surge.sh
- **Production** (only after the owner approves): `npm run deploy:production` publishes to https://dreamhouse-kitchens.surge.sh

`npm run build:preview` is the same preview build without uploading. Preview sets `SITE_PREVIEW=1`, which points canonical URLs at the preview host and adds `noindex`.

Surge must already be logged in (`npx surge login`), or set the token the CLI expects.

To point a domain you own at the approved site:

1. Publish production with `npm run deploy:production`, or run `npx surge ./dist your-domain.com` after `npm run build`. Surge prints the DNS records if the domain is not pointed at it yet.
2. Add those records at your DNS host, then publish once more.
3. Set the production URL in `astro.config.mjs` and `src/data/site.ts`, then rebuild so the sitemap and canonical links match.
