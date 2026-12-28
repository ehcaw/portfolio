import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import { cloudflare } from "@cloudflare/vite-plugin";
import viteReact from "@vitejs/plugin-react";

export default defineConfig({
  // Stops Vite from walking up and loading the old site's Tailwind config.
  css: { postcss: { plugins: [] } },
  plugins: [
    cloudflare({ viteEnvironment: { name: "ssr" } }),
    tanstackStart({
      // Every page is static. The home page links to all of them, so crawling finds them.
      // autoSubfolderIndex off keeps URLs free of a trailing-slash redirect on Cloudflare.
      prerender: { enabled: true, crawlLinks: true, autoSubfolderIndex: false },
    }),
    viteReact(),
  ],
});
