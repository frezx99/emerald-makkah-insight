import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// GitHub Pages build: static SPA output in dist/client (set by the deploy workflow).
const isPages = process.env.GITHUB_PAGES === "true";

export default defineConfig({
  tanstackStart: {
    server: { entry: "server" },
    ...(isPages ? { spa: { enabled: true, prerender: { outputPath: "/index.html" } } } : {}),
  },
  ...(isPages ? { nitro: false as const, vite: { base: process.env.BASE_PATH ?? "/" } } : {}),
});
