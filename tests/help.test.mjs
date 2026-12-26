// node --test tests/help.test.mjs
// The Help section (/help/): its pages are what tools/help/build.mjs writes, every internal link and anchor
// resolves, the sections the Studio may deep-link to exist, and help.css keeps to Peter's rules (nc-ui tokens only:
// no raw colours, no green, no pills).
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { ORDER, buildAll, fileOf } from "../tools/help/build.mjs";
import { checkLinks } from "../tools/help/check-links.mjs";

const site = resolve(dirname(fileURLToPath(import.meta.url)), "..");

test("help pages are what tools/help/build.mjs writes", async () => {
  for (const { file, html } of await buildAll()) {
    assert.equal(readFileSync(join(site, file), "utf8"), html, `${file} is stale: run node tools/help/build.mjs`);
  }
});

test("every internal link and anchor in /help/ resolves, and no page repeats an id", () => {
  const { pages, problems } = checkLinks();
  assert.equal(pages, ORDER.length);
  assert.deepEqual(problems, []);
});

test("every help page links to every other one, with breadcrumbs", () => {
  for (const slug of ORDER) {
    const html = readFileSync(join(site, fileOf(slug)), "utf8");
    assert.match(html, /class="crumbs"/, `${slug}: breadcrumbs`);
    for (const other of ORDER) {
      const url = other === "index" ? "/help/" : `/help/${other}/`;
      assert.ok(html.includes(`href="${url}"`), `${slug} links to ${url}`);
    }
  }
});

test("the anchors the Studio can deep-link to exist", () => {
  const want = {
    studio: ["header", "mix", "adding", "transport", "scenes", "first-visit", "reset", "sharing", "midi", "keys", "offline", "saves"],
    astrid: ["keyboard", "presets", "arp", "vco", "voices", "unison", "modulation", "vcf", "vca", "hacks"],
    petra: ["transport", "presets", "pattern", "sound", "params", "hacks"],
    olive: ["pattern", "sequencer", "voice", "hacks"],
    nyx: ["pads", "library", "params", "grab", "chop", "instrument", "hacks"],
    lucy: ["transport", "input", "takes", "hacks"],
    calliope: ["mode", "chord", "pads", "rings", "played", "rhythm", "targets"],
    vane: ["lanes", "drone", "catcher", "modulation"],
    lupa: ["jam", "setup", "passes", "chords", "edit", "voice", "sections"],
    olga: ["lfo"],
    layers: ["layer", "presets"],
    aria: ["station", "signals", "phone"],
  };
  for (const [slug, ids] of Object.entries(want)) {
    const html = readFileSync(join(site, fileOf(slug)), "utf8");
    for (const id of ids) assert.ok(html.includes(` id="${id}"`), `/help/${slug}/#${id}`);
  }
});

test("help.css uses nc-ui tokens only: no raw colours, no green, no pills", () => {
  const css = readFileSync(join(site, "help/help.css"), "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
  const rules = css.replace(/@font-face\{[^}]*\}/g, "");
  assert.doesNotMatch(rules, /#[0-9a-f]{3,8}\b/i, "a hex colour");
  assert.doesNotMatch(rules, /\b(rgb|rgba|hsl|hsla|oklch|oklab|lab|lch)\(/i, "a colour function");
  assert.doesNotMatch(rules, /\b(green|lime|olive|teal)\b/i, "green");
  for (const m of rules.matchAll(/border-radius:\s*([^;}]+)/g))
    assert.match(m[1].trim(), /^var\(--nc-ui-radius-(xs|none)\)$/, `radius ${m[1]}: rectangles only`);
  for (const m of rules.matchAll(/(?<![\w-])(color|background|border(?:-(?:top|bottom|left|right))?(?:-color)?|fill|stroke|outline):\s*([^;}]+)/g)) {
    const v = m[2];
    if (/^(none|0|transparent|inherit|currentColor)$/.test(v.trim())) continue;
    if (/^\d/.test(v.trim()) && !/var\(/.test(v)) continue; // widths such as border-bottom-width: 0
    assert.match(v, /var\(--nc-ui-/, `${m[1]}: ${v} uses a token`);
  }
});

test("help pages use no inline colours, scripts or images", () => {
  for (const slug of ORDER) {
    const html = readFileSync(join(site, fileOf(slug)), "utf8");
    assert.doesNotMatch(html, /<script\b/i, `${slug}: no script`);
    assert.doesNotMatch(html, /<img\b/i, `${slug}: no image`);
    assert.doesNotMatch(html, /style="/i, `${slug}: no inline style`);
    assert.doesNotMatch(html, /#[0-9a-f]{6}\b/i, `${slug}: no raw colour`);
  }
});

test("Source on GitHub: off until launch; when on, every page links its folders in netcomposer-art/triki", async () => {
  const { SOURCE, SOURCE_LIVE, sourceUrl } = await import("../tools/help/source.mjs");
  const { loadPages, render } = await import("../tools/help/build.mjs");
  assert.deepEqual(Object.keys(SOURCE).sort(), [...ORDER].sort(), "every help page has its source folders");
  const pages = await loadPages();
  for (const slug of ORDER) {
    const shown = readFileSync(join(site, fileOf(slug)), "utf8");
    // triki is private until the open-source launch: no page may link it yet.
    if (!SOURCE_LIVE) assert.ok(!shown.includes("github.com/netcomposer-art/triki"), `${slug}: no triki link before launch`);
    const live = render(pages, slug, true);
    for (const path of SOURCE[slug]) {
      assert.ok(live.includes(`href="${sourceUrl(path)}"`), `${slug}: links ${path || "the repository"} when on`);
      assert.match(path, /^$|^(apps|packages)\/[a-z-]+$/, `${slug}: ${path} is a triki folder`);
    }
    assert.match(live, /<p class="source">Source on GitHub: /, `${slug}: the line under the title`);
  }
});
