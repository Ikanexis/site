import { defineConfig } from "vite";

// BASE_PATH is set by the Pages workflow: "/site/" while the site lives at
// ikanexis.github.io/site/, "/" once a custom domain is attached. Local dev and
// preview default to "/".
const base = process.env.BASE_PATH ?? "/";

export default defineConfig({
  base: base.endsWith("/") ? base : `${base}/`,
  build: {
    target: "es2022",
  },
});
