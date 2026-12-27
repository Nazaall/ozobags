import { build, defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import fs from "fs";
import { pathToFileURL } from "url";
import { componentTagger } from "lovable-tagger";
import { imagetools } from "vite-imagetools";

const SITE = "https://ozobags.com";

// Every page of the site. The server (Apache on cPanel) has no rewrite rules,
// so each page gets its own file, e.g. /catalogue/ -> catalogue/index.html.
// title/description override the defaults in index.html.
const PAGES: { path: string; title?: string; description?: string }[] = [
  { path: "/" },
  {
    path: "/catalogue/",
    title: "B2B Bag Catalogue: Corporate Gifting & Bulk Orders | OZO Bags",
    description:
      "Browse corporate gift bags, laptop bags, office bags, delivery bags and handbags, plus jute bags made to order. Custom branding on bulk orders across India.",
  },
];

const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// Replaces exactly one match, and fails the build if index.html no longer has it.
const replaceOnce = (html: string, pattern: RegExp, value: string) => {
  if (!pattern.test(html)) throw new Error(`prerender: ${pattern} not found in index.html`);
  return html.replace(pattern, () => value);
};

// Writes each page's real content, title and canonical address into its HTML
// file, so search engines can read the page without running JavaScript. In the
// browser, React then takes over exactly as before.
const prerenderPages = (): Plugin => {
  let outDir = "dist";
  let root = "";
  let mode = "production";
  return {
    name: "prerender-pages",
    apply: (config, { command }) => command === "build" && !config.build?.ssr,
    configResolved(config) {
      root = config.root;
      mode = config.mode;
      outDir = path.resolve(config.root, config.build.outDir);
    },
    async closeBundle() {
      const ssrDir = path.join(root, "node_modules/.prerender");
      await build({
        root,
        mode,
        logLevel: "warn",
        publicDir: false,
        ssr: { noExternal: true },
        build: { ssr: "src/prerender.tsx", outDir: ssrDir, emptyOutDir: true },
      });
      const entry = pathToFileURL(path.join(ssrDir, "prerender.js")).href;
      const { render } = (await import(entry)) as { render: (url: string) => string };
      const template = fs.readFileSync(path.join(outDir, "index.html"), "utf8");

      for (const page of PAGES) {
        const url = SITE + page.path;
        const body = render(page.path);
        if (!body.includes("<h1")) throw new Error(`prerender: ${page.path} has no content`);

        let html = replaceOnce(template, /<div id="root"><\/div>/, `<div id="root">${body}</div>`);
        html = replaceOnce(html, /<\/title>/, `</title>\n    <link rel="canonical" href="${url}" />`);
        html = replaceOnce(html, /<meta property="og:url"[^>]*>/, `<meta property="og:url" content="${url}" />`);
        if (page.title) {
          const title = escapeHtml(page.title);
          html = replaceOnce(html, /<title>[^<]*<\/title>/, `<title>${title}</title>`);
          html = replaceOnce(html, /<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${title}" />`);
        }
        if (page.description) {
          const text = escapeHtml(page.description);
          html = replaceOnce(html, /<meta name="description"[^>]*>/, `<meta name="description" content="${text}" />`);
          html = replaceOnce(html, /<meta property="og:description"[^>]*>/, `<meta property="og:description" content="${text}" />`);
        }
        const dir = path.join(outDir, page.path);
        fs.mkdirSync(dir, { recursive: true });
        fs.writeFileSync(path.join(dir, "index.html"), html);
      }
      fs.rmSync(ssrDir, { recursive: true, force: true });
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
    prerenderPages(),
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
