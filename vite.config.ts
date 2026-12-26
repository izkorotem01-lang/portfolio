import fs from "node:fs";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

const SITE = "https://rizzprod.com";
const EN_URL = `${SITE}/en`;
const HB_URL = `${SITE}/hb`;

function withPageUrl(html: string, pageUrl: string) {
  return html
    .split(`<link rel="canonical" href="${EN_URL}" />`)
    .join(`<link rel="canonical" href="${pageUrl}" />`)
    .split(`<meta property="og:url" content="${EN_URL}" />`)
    .join(`<meta property="og:url" content="${pageUrl}" />`)
    .split(`<meta name="twitter:url" content="${EN_URL}" />`)
    .join(`<meta name="twitter:url" content="${pageUrl}" />`)
    .split(`"url": "${EN_URL}"`)
    .join(`"url": "${pageUrl}"`);
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [
    react(),
    {
      // Copy Overhaul (EN): emit dist/en.html with the new English title/social meta.
      // Cloudflare static assets serve /en from en.html; every other route (incl. /hb)
      // keeps index.html exactly as before.
      // Domain SEO: index.html and en.html point at https://rizzprod.com/en
      // (the site root client-redirects to /en). hb.html is the Hebrew page and
      // points at https://rizzprod.com/hb. Routes themselves are unchanged.
      name: "rizz-en-head",
      apply: "build",
      enforce: "post",
      writeBundle(options) {
        const outDir = options.dir ?? "dist";
        const indexPath = path.join(outDir, "index.html");
        if (!fs.existsSync(indexPath)) return;
        const source = fs.readFileSync(indexPath, "utf8");
        const OLD_TITLE = "RIZZ Productions | We help brands & creators look undeniable on video";
        const NEW_TITLE = "RIZZ Productions | We turn your videos into clients";
        const html = source.split(OLD_TITLE).join(NEW_TITLE);
        if (html === source) {
          this.warn("rizz-en-head: old title not found in index.html; en.html not emitted");
          return;
        }
        fs.writeFileSync(path.join(outDir, "en.html"), html);
        const hb = withPageUrl(source, HB_URL);
        if (hb === source) {
          this.warn("rizz-en-head: English page URL not found; hb.html not emitted");
          return;
        }
        fs.writeFileSync(path.join(outDir, "hb.html"), hb);
      },
    },
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  assetsInclude: ["**/*.JPG", "**/*.jpg", "**/*.jpeg", "**/*.JPEG"],
}));
