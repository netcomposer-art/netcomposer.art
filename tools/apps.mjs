// The three instruments netcomposer.art serves next to /create/, and the Studio that plays them on one page (one
// origin, so NC Sync's BroadcastChannel reaches all of them and the Studio can load them in same-origin iframes).
// Shared by tools/pull-app.mjs, tools/serve-local.mjs and tests/apps.test.mjs.
// Every app's source is one folder (`dir`) of the triki monorepo (netcomposer-art/triki, since 2026-12-15);
// `build` runs in that folder and `out` is relative to it.
export const APPS = {
  synth: {
    name: "ASTRID",
    repo: "netcomposer-art/triki",
    dir: "apps/astrid",
    build: ["node", "artifacts/netcomposer-synth/build-site.mjs"],
    out: "artifacts/netcomposer-synth/dist/site",
  },
  rhythm: {
    name: "PETRA Rhythm",
    repo: "netcomposer-art/triki",
    dir: "apps/petra",
    build: ["node", "scripts/build-site.mjs"],
    out: "apps/rhythm/dist",
  },
  bass: {
    name: "OLIVE Bass",
    repo: "netcomposer-art/triki",
    dir: "apps/olive",
    build: ["node", "scripts/build-site.mjs"],
    out: "apps/bass/dist",
  },
  studio: {
    name: "TRIKI Studio",
    repo: "netcomposer-art/triki",
    dir: "apps/studio",
    build: ["node", "scripts/build-site.mjs"],
    out: "dist",
    // The Studio loads the instruments in iframes from their own paths.
    alsoLoads: ["/rhythm/", "/bass/", "/synth/", "/lucy/", "/nyx/", "/calliope/", "/vane/", "/lfo/", "/layers/", "/aria/", "/looper/"],
  },
  lucy: {
    name: "LUCY Audio",
    repo: "netcomposer-art/triki",
    dir: "apps/lucy",
    build: ["node", "scripts/build-site.mjs"],
    out: "dist",
  },
  nyx: {
    name: "NYX Sampler",
    repo: "netcomposer-art/triki",
    dir: "apps/nyx",
    build: ["node", "scripts/build-site.mjs"],
    out: "dist",
  },
  // The Studio's note generator (no sound of its own): it plays the instruments over the Studio's notes bus.
  calliope: {
    name: "CALLIOPE Generator",
    repo: "netcomposer-art/triki",
    dir: "apps/calliope",
    build: ["node", "scripts/build-site.mjs"],
    out: "dist",
  },
  // The Studio's arp module (no sound of its own): up to four lanes that never restart, each played into an
  // instrument over the Studio's notes bus (Peter, 2026-12-01). Only when the player adds it.
  vane: {
    name: "VANE Arp",
    repo: "netcomposer-art/triki",
    dir: "apps/vane",
    build: ["node", "scripts/build-site.mjs"],
    out: "dist",
  },
  // The Studio's Global LFOs (no sound of its own): four LFOs every instrument computes alike, in phase
  // (Peter, 2026-12-02). Only when the player adds it.
  lfo: {
    name: "OLGA LFO",
    repo: "netcomposer-art/triki",
    dir: "apps/olga",
    build: ["node", "scripts/build-site.mjs"],
    out: "dist",
  },
  // LAYLA, the Studio's Layers module (no sound of its own): one keyboard plays up to four instruments at once, each at
  // its own octave, semitones, keys and level (Peter, 2026-12-04; named LAYLA 2026-12-15, key and /layers/ kept).
  // Only when the player adds it.
  layers: {
    name: "LAYLA Layers",
    repo: "netcomposer-art/triki",
    dir: "apps/layla",
    build: ["node", "scripts/build-site.mjs"],
    out: "dist",
  },
  // The Studio's Situation module (no sound of its own): a live seismometer as the Ground wavetable and Energy for the
  // instruments, over the Studio's situation bus (Peter, 2026-11-06).
  aria: {
    name: "ARIA Situation",
    repo: "netcomposer-art/triki",
    dir: "apps/aria",
    build: ["node", "scripts/build-site.mjs"],
    out: "dist",
  },
  // The Studio's song looper (no sound of its own): records what's played on ASTRID and NYX in laps and plays it
  // back over the Studio's notes bus (Peter, 2026-11-10). Only when the player adds it.
  looper: {
    name: "LUPA Looper",
    repo: "netcomposer-art/triki",
    dir: "apps/lupa",
    build: ["node", "scripts/build-site.mjs"],
    out: "dist",
  },
};

/** The monorepo every app and nc-ui is built from. */
export const MONOREPO = "netcomposer-art/triki";
/** nc-ui's folder in it. */
export const UI_DIR = "packages/nc-ui";

/** nc-ui, served once at /nc-ui/ and linked by every app (tools/pull-ui.mjs). */
export const UI_BASE = "/nc-ui/";
export const UI_FILES = ["nc-ui.css", "nc-ui.min.css", "tokens.css", "confirm.css", "tokens.resolved.json"];

/** Problems with a built app folder (empty list when it is fine to publish at /<key>/). */
export function checkAppFolder(files, key, readText) {
  const base = `/${key}/`;
  const problems = [];
  if (!files.includes("index.html")) problems.push("no index.html");
  if (!files.includes("BUILD.txt")) problems.push("no BUILD.txt");
  for (const f of files) {
    if (f.endsWith(".map")) problems.push(`source map ${f}`);
    if (f.split("/").some((part) => part.startsWith("_")))
      problems.push(`${f}: starts with "_" (fine with .nojekyll, but check it is meant to ship)`);
  }
  if (files.includes("BUILD.txt")) {
    const build = readText("BUILD.txt");
    if (!build.includes(`base: ${base}`)) problems.push(`BUILD.txt base is not ${base}`);
    if (/uncommitted/.test(build)) problems.push("built with uncommitted changes");
    if (!/^commit: [0-9a-f]{40}/m.test(build)) problems.push("BUILD.txt has no commit");
  }
  if (files.includes("index.html")) {
    const html = readText("index.html");
    for (const m of html.matchAll(/\b(?:src|href)="([^"]+)"/g)) {
      const url = m[1];
      if (/^(?:[a-z]+:|\/\/|#|data:)/i.test(url)) continue;
      // The one shared stylesheet every app links (the live nc-ui) is the only allowed exception.
      if (url.startsWith(UI_BASE) && UI_FILES.includes(url.slice(UI_BASE.length))) continue;
      if (url.startsWith("/") && !url.startsWith(base))
        problems.push(`index.html points outside ${base}: ${url}`);
    }
  }
  return problems;
}
