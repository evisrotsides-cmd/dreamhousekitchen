import type { APIRoute } from "astro";
import { isPreview, siteUrl } from "../data/site";

export const prerender = true;

export const GET: APIRoute = () => {
  const body = isPreview
    ? "User-agent: *\nDisallow: /\n"
    : `# ${siteUrl}\nUser-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`;
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
