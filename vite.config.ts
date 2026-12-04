import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import fs from "fs";
import path from "path";
import { componentTagger } from "lovable-tagger";
import {
  EVC_BLOGS,
  EVC_HOME,
  EVC_TRAINING,
  EVC_SITE,
  evcJsonLd,
  evcRobots,
  evcSocial,
  type EvcPageMeta,
} from "./src/pages/evcharm/seo";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/**
 * Writes dist/evcharm.html, dist/evcharm-blogs.html and
 * dist/evcharm-delhi-electric-vehicle-training.html: copies of the built index.html
 * whose <head> carries EV Charm's own title, description, canonical, Open Graph, favicon
 * and JSON-LD (no Twitter card, no Mazout/LinkedIn Organization), plus a plain-text
 * summary inside #root for crawlers that don't run JS. Caddy serves `{path}.html`, so
 * these are what those EV Charm paths return. createRoot() replaces #root on load,
 * and tags marked data-rh="true" are adopted (not duplicated) by react-helmet-async.
 */
const evcharmStaticHead = (): Plugin => {
  let outDir = "dist";
  const render = (base: string, m: EvcPageMeta) => {
    const rh = 'data-rh="true"';
    const head = [
      `<title>${esc(m.title)}</title>`,
      `<meta name="description" content="${esc(m.description)}" ${rh} />`,
      `<meta name="keywords" content="${esc(m.keywords)}" ${rh} />`,
      `<link rel="canonical" href="${EVC_SITE}${m.path}" ${rh} />`,
      `<meta name="robots" content="${evcRobots}" ${rh} />`,
      `<meta name="googlebot" content="${evcRobots}" ${rh} />`,
      ...Object.entries(evcSocial(m)).map(
        ([p, c]) => `<meta property="${p}" content="${esc(c)}" ${rh} />`,
      ),
      `<link rel="icon" type="image/svg+xml" href="/evcharm-favicon.svg" ${rh} />`,
      `<link rel="apple-touch-icon" href="/evcharm-logo.png" ${rh} />`,
      ...evcJsonLd(m).map(
        (s) => `<script type="application/ld+json" ${rh}>${JSON.stringify(s).replace(/</g, "\\u003c")}</script>`,
      ),
    ].join("\n    ");

    const fb = m.fallback;
    const body =
      `<main style="font-family:system-ui,sans-serif;max-width:720px;margin:3rem auto;padding:0 1rem;color:#1C2A29">` +
      `<h1>${esc(fb.h1)}</h1>` +
      fb.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("") +
      `<ul>${fb.links.map((l) => `<li><a href="${esc(l.href)}">${esc(l.label)}</a></li>`).join("")}</ul>` +
      `</main>`;

    let html = base
      // Site-wide Mazout/Zooty tags that must not describe EV Charm.
      .replace(/<title>[\s\S]*?<\/title>/, "")
      .replace(/^\s*<meta (?:property="og:|name="twitter:)[^>]*>\s*$/gm, "")
      .replace(/^\s*<link rel="icon"[^>]*>\s*$/gm, "")
      .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, "")
      .replace(/<!--[\s\S]*?-->/g, "")
      .replace("</head>", `  ${head}\n  </head>`)
      .replace('<div id="root"></div>', `<div id="root">${body}</div>`);
    html = html.replace(/\n\s*\n+/g, "\n");

    const leftovers = ["og:image\" content=\"https://mazoutelectric.com/og-image", "twitter:", "linkedin.com"].filter((x) =>
      html.includes(x),
    );
    if (leftovers.length || !html.includes('<div id="root"><main')) {
      throw new Error(`evcharmStaticHead: unexpected index.html shape for ${m.path} (${leftovers.join(", ")})`);
    }
    return html;
  };

  return {
    name: "evcharm-static-head",
    apply: "build",
    configResolved(c) {
      outDir = path.resolve(c.root, c.build.outDir);
    },
    closeBundle() {
      const base = fs.readFileSync(path.join(outDir, "index.html"), "utf8");
      for (const m of [EVC_HOME, EVC_BLOGS, EVC_TRAINING]) {
        fs.writeFileSync(path.join(outDir, `${m.path.slice(1)}.html`), render(base, m));
      }
    },
  };
};

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [react(), mode === "development" && componentTagger(), evcharmStaticHead()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
    dedupe: ["react", "react-dom", "react/jsx-runtime", "react/jsx-dev-runtime"],
  },
}));
