import { defineConfig } from "astro/config";
import netlify from "@astrojs/netlify";

export default defineConfig({
  site: "https://i4-releaf.github.io/The-Louisian-Prototype/",
  base: "/The-Louisian-Prototype/",
  trailingSlash: "always",
  output: "static",
  adapter: netlify({}),
  build: {},
  integrations: [],
});