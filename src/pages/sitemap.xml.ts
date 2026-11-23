import type { APIRoute } from "astro";
import { collections } from "../data/collections";
import { siteUrl } from "../data/site";

export const prerender = true;

export const GET: APIRoute = () => {
  const paths = [
    "/",
    "/collections",
    "/about",
    "/contact",
    ...collections.map((collection) => `/collections/${collection.slug}`),
  ];
  const urls = paths
    .map((path) => `  <url><loc>${siteUrl}${path === "/" ? "/" : path}</loc></url>`)
    .join("\n");
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(body, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
