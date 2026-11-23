// @ts-check
import { defineConfig } from "astro/config";

const preview = process.env.SITE_PREVIEW === "1";

// https://astro.build/config
export default defineConfig({
  site: preview
    ? "https://dreamhouse-kitchens-preview.surge.sh"
    : "https://dreamhouse-kitchens.surge.sh",
  vite: {
    define: {
      "process.env.SITE_PREVIEW": JSON.stringify(process.env.SITE_PREVIEW ?? ""),
    },
  },
  devToolbar: { enabled: false },
  trailingSlash: "never",
  build: {
    format: "directory",
  },
});
