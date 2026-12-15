#!/usr/bin/env node
// Checks every link in the Help pages (help/**/index.html): each internal link points at a file this site has, each
// #anchor at an id on its page (Help pages and any other page of the site), and no page repeats an id.
//
//   node tools/help/check-links.mjs     prints each problem; exit 1 if there is any
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const site = resolve(dirname(fileURLToPath(import.meta.url)), "..", "..");

const walk = (dir) =>
  readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });

/** The file a site path is served from ("/help/" → help/index.html), or null outside the site. */
function fileFor(pathname) {
  let p = decodeURIComponent(pathname);
  if (p.endsWith("/")) p += "index.html";
  const file = join(site, p);
  if (!file.startsWith(site)) return null;
  if (existsSync(file) && statSync(file).isDirectory()) return join(file, "index.html");
  return file;
}

const idsCache = new Map();
function idsOf(file) {
  if (!idsCache.has(file)) {
    const html = readFileSync(file, "utf8");
    idsCache.set(file, [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  }
  return idsCache.get(file);
}

export function checkLinks() {
  const problems = [];
  const pages = walk(join(site, "help")).filter((f) => f.endsWith(".html"));
  let links = 0;
  for (const page of pages) {
    const rel = relative(site, page);
    const html = readFileSync(page, "utf8");
    const ids = idsOf(page);
    const seen = new Set();
    for (const id of ids) {
      if (seen.has(id)) problems.push(`${rel}: id "${id}" appears twice`);
      seen.add(id);
    }
    const base = new URL(`https://netcomposer.art/${rel.replace(/index\.html$/, "")}`);
    for (const m of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
      const raw = m[1];
      links++;
      if (/^(mailto:|tel:|data:)/.test(raw)) continue;
      const u = new URL(raw, base);
      if (u.origin !== "https://netcomposer.art") continue; // outside links are not checked here
      const file = fileFor(u.pathname);
      if (!file || !existsSync(file)) {
        problems.push(`${rel}: ${raw} → no file ${file ? relative(site, file) : u.pathname}`);
        continue;
      }
      if (u.hash && file.endsWith(".html")) {
        const id = decodeURIComponent(u.hash.slice(1));
        if (!idsOf(file).includes(id)) problems.push(`${rel}: ${raw} → no id "${id}" in ${relative(site, file)}`);
      }
    }
  }
  return { pages: pages.length, links, problems };
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { pages, links, problems } = checkLinks();
  for (const p of problems) console.error(p);
  console.log(`${pages} pages, ${links} links, ${problems.length} problems`);
  process.exit(problems.length ? 1 : 0);
}
