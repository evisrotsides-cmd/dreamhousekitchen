// @ts-check
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  site: "https://dreamhouse-kitchens.surge.sh",
  devToolbar: { enabled: false },
  trailingSlash: "never",
  build: {
    format: "directory",
  },
});
