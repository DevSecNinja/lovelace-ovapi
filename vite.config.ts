import { defineConfig } from "vite";
import { readFileSync } from "node:fs";

export default defineConfig({
  build: {
    lib: {
      entry: "src/index.ts",
      formats: ["es"],
      fileName: () => "lovelace-ovapi.js",
    },
    target: "es2022",
    rollupOptions: {
      // Rolldown's per-module source comments change format between patch
      // releases; leaving them out keeps the committed bundle reproducible.
      experimental: { attachDebugInfo: "none" },
      output: {
        banner: `/*!\n${readFileSync("node_modules/lit/LICENSE", "utf8")}\n*/`,
      },
    },
  },
  server: { fs: { strict: true } },
});
