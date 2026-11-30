import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://lucaangioloni.github.io",
  trailingSlash: "ignore",
  build: {
    format: "directory",
  },
});
