import { defineConfig } from "astro/config";
import netlify from "@astrojs/netlify";

export default defineConfig({
  site: "https://thelouisian.netlify.app",
  trailingSlash: "always",
  output: "static",
  adapter: netlify({}),
  build: {},
  integrations: [],
});