import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import fs from "fs";
import { componentTagger } from "lovable-tagger";
import { imagetools } from "vite-imagetools";

// Extra pages served by the same app. The server (Apache on cPanel) has no
// rewrite rules, so each page gets its own folder with a copy of index.html,
// e.g. /catalogue/ -> catalogue/index.html. React Router then shows the page.
const EXTRA_PAGES = ["catalogue"];

const extraPageFolders = (): Plugin => {
  let outDir = "dist";
  return {
    name: "extra-page-folders",
    apply: "build",
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      const html = fs.readFileSync(path.join(outDir, "index.html"));
      for (const page of EXTRA_PAGES) {
        fs.mkdirSync(path.join(outDir, page), { recursive: true });
        fs.writeFileSync(path.join(outDir, page, "index.html"), html);
      }
    },
  };
};

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [
    react(),
    // Only touches images imported with resize options (the catalogue photos).
    imagetools(),
    extraPageFolders(),
    mode === "development" && componentTagger(),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    rollupOptions: {
      output: {
        // Catalogue photo names can contain spaces etc.; keep URLs clean.
        assetFileNames: (asset) => {
          const base = path.parse(asset.name ?? "asset").name;
          const safe = base.replace(/[^A-Za-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "") || "asset";
          return `assets/${safe}-[hash][extname]`;
        },
      },
    },
  },
}));
