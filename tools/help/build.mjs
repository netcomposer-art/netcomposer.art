#!/usr/bin/env node
// The Help section (/help/): plain static pages, written from tools/help/pages/*.mjs by this script.
//
//   node tools/help/build.mjs           write help/**/index.html
//   node tools/help/build.mjs --check   exit 1 if a page is not what this would write (tests/help.test.mjs)
//
// Each page module exports { slug, title, nav, description, body }: body is the page's HTML (its sections, each
// h2 and h3 with an id, so the Studio can deep-link: /help/astrid/#voices). This script adds the head, the header,
// the nav to every page, the breadcrumbs, "On this page" and the previous / next links. No scripts on the pages.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { sourceLine } from "./source.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const site = resolve(here, "..", "..");
const SITE_URL = "https://netcomposer.art";

/** Every page, in reading order, grouped as the nav shows them. */
export const GROUPS = [
  { name: "Start", pages: ["index", "studio"] },
  { name: "Instruments", pages: ["astrid", "petra", "olive", "nyx", "lucy"] },
  { name: "Modules", pages: ["calliope", "vane", "lupa", "olga", "layers", "aria"] },
  { name: "Reference", pages: ["effects", "glossary", "troubleshooting"] },
];
export const ORDER = GROUPS.flatMap((g) => g.pages);

export async function loadPages() {
  const pages = {};
  for (const slug of ORDER) {
    const mod = await import(pathToFileURL(join(here, "pages", `${slug}.mjs`)).href);
    const p = mod.default;
    if (p.slug !== slug) throw new Error(`help: ${slug}.mjs says slug ${p.slug}`);
    pages[slug] = p;
  }
  return pages;
}

export const urlOf = (slug) => (slug === "index" ? "/help/" : `/help/${slug}/`);
export const fileOf = (slug) => (slug === "index" ? "help/index.html" : `help/${slug}/index.html`);

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const strip = (s) => s.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();

/** The h2s of a body, for "On this page": [{ id, text }]. */
export function sectionsOf(body) {
  const out = [];
  for (const m of body.matchAll(/<h2 id="([^"]+)"[^>]*>([\s\S]*?)<\/h2>/g)) out.push({ id: m[1], text: strip(m[2]) });
  return out;
}

/** Each h2 / h3 with an id gets a quiet "#" link to itself, so an anchor can be copied. */
function withAnchors(body) {
  return body.replace(/<(h[23]) id="([^"]+)"([^>]*)>([\s\S]*?)<\/\1>/g, (_m, tag, id, rest, inner) =>
    `<${tag} id="${id}"${rest}>${inner}<a class="anchor" href="#${id}" aria-label="Link to this section">#</a></${tag}>`,
  );
}

function navList(pages, current) {
  return GROUPS.map(
    (g) =>
      `<li class="nav-group"><span class="nav-head">${esc(g.name)}</span><ul>${g.pages
        .map((s) => {
          const here = s === current ? ' aria-current="page"' : "";
          return `<li><a href="${urlOf(s)}"${here}>${pages[s].nav}</a></li>`;
        })
        .join("")}</ul></li>`,
  ).join("");
}

export function render(pages, slug, live) {
  const p = pages[slug];
  const i = ORDER.indexOf(slug);
  const prev = i > 0 ? ORDER[i - 1] : null;
  const next = i < ORDER.length - 1 ? ORDER[i + 1] : null;
  const secs = sectionsOf(p.body);
  const crumbs =
    slug === "index"
      ? `<li><a href="/">TRIKI</a></li><li aria-current="page">Help</li>`
      : `<li><a href="/">TRIKI</a></li><li><a href="/help/">Help</a></li><li aria-current="page">${p.nav}</li>`;
  const toc =
    secs.length > 1 && slug !== "index"
      ? `<nav class="toc" aria-labelledby="toc-h"><h2 class="toc-h" id="toc-h">On this page</h2><ol>${secs
          .map((s) => `<li><a href="#${s.id}">${esc(s.text)}</a></li>`)
          .join("")}</ol></nav>`
      : "";
  const pager = `<nav class="pager" aria-label="Previous and next page">${
    prev ? `<a class="prev" href="${urlOf(prev)}"><span>Previous</span>${pages[prev].nav}</a>` : "<span></span>"
  }${next ? `<a class="next" href="${urlOf(next)}"><span>Next</span>${pages[next].nav}</a>` : "<span></span>"}</nav>`;
  const title = slug === "index" ? "Help — TRIKI" : `${strip(p.title)} — TRIKI Help`;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(p.description)}">
<link rel="canonical" href="${SITE_URL}${urlOf(slug)}">
<link rel="license" href="https://creativecommons.org/licenses/by-sa/4.0/">
<link rel="stylesheet" href="/nc-ui/nc-ui.css">
<link rel="stylesheet" href="/help/help.css">
</head>
<body class="help">
<a class="skip" href="#main">Skip to the text</a>
<header class="bar">
<a class="brand" href="/help/">TRIKI <span class="sep">/</span> Help</a>
<a class="open" href="/studio/">Open the Studio</a>
</header>
<div class="frame">
<nav class="side" aria-label="Help pages"><ul>${navList(pages, slug)}</ul></nav>
<main id="main">
<details class="pages-phone"><summary>All help pages</summary><ul>${navList(pages, slug)}</ul></details>
<ol class="crumbs" aria-label="Breadcrumbs">${crumbs}</ol>
<h1>${p.title}</h1>
${p.lede ? `<p class="lede">${p.lede}</p>` : ""}
${sourceLine(slug, live)}${toc}
${withAnchors(p.body.trim())}
${pager}
</main>
</div>
<footer class="foot">
<p>TRIKI · a NetComposer project by Peter Semmelhack. This help is <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. <a href="/">netcomposer.art</a> · <a href="/studio/">Studio</a> · <a href="https://github.com/netcomposer-art/netcomposer.art/issues">Report a problem with this help</a></p>
</footer>
</body>
</html>
`;
}

export async function buildAll() {
  const pages = await loadPages();
  return ORDER.map((slug) => ({ file: fileOf(slug), html: render(pages, slug) }));
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const check = process.argv.includes("--check");
  const stale = [];
  for (const { file, html } of await buildAll()) {
    const path = join(site, file);
    let old = null;
    try {
      old = readFileSync(path, "utf8");
    } catch {}
    if (old === html) continue;
    if (check) stale.push(file);
    else {
      mkdirSync(dirname(path), { recursive: true });
      writeFileSync(path, html);
      console.log(`wrote ${file}`);
    }
  }
  if (check && stale.length) {
    console.error(`help: out of date: ${stale.join(", ")}. Run node tools/help/build.mjs`);
    process.exit(1);
  }
}
