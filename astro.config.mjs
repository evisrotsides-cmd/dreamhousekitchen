// @ts-check
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  site: "https://dreamhousekitchen.com",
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
