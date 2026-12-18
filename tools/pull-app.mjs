#!/usr/bin/env node
// Copies a built app into this site: synth/ (ASTRID), rhythm/ (Rhythm), bass/ (Bass), studio/ (Studio), lucy/ (LUCY),
// nyx/ (NYX), calliope/ (CALLIOPE, the Studio's note generator), vane/ (VANE, the Studio's arp module), lfo/ (the Studio's Global LFOs), layers/ (LAYLA, the Studio's Layers module), aria/ (ARIA, the Studio's Situation module), looper/
// (the Studio's Looper).
//
//   node tools/pull-app.mjs <synth|rhythm|bass|studio|lucy|nyx|calliope|vane|lfo|layers|aria|looper> --from <path to a clone of netcomposer-art/triki at the commit to ship>
//        [--no-build]   copy the clone's existing build output instead of building
//
// The clone must be checked out at the commit to ship (normally its main after the hosting PR
// merged) with node_modules installed; it must have no uncommitted changes. The app's own
// build:site script builds it for /<app>/ and writes BUILD.txt (repo, commit, date, base).
// This script replaces <app>/ here with that output, after checking it (tools/apps.mjs).
// Then it rewrites sw.js and the pages' registration for offline (tools/offline.mjs).
// Nothing is pushed: commit the folder (and sw.js) in a PR; merging to main publishes it on GitHub Pages.
import { execFileSync } from "node:child_process";
import { cpSync, existsSync, readFileSync, readdirSync, rmSync, statSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { APPS, MONOREPO, checkAppFolder } from "./apps.mjs";
import { describe, updateOffline } from "./offline.mjs";

const site = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const [key, ...rest] = process.argv.slice(2);
const app = APPS[key];
const fromIdx = rest.indexOf("--from");
const from = fromIdx >= 0 ? resolve(rest[fromIdx + 1] ?? "") : "";
if (!app || !from) {
  console.error("usage: node tools/pull-app.mjs <synth|rhythm|bass|studio|lucy|nyx|calliope|vane|lfo|layers|aria|looper> --from <triki clone> [--no-build]");
  process.exit(2);
}
const git = (...args) => execFileSync("git", args, { cwd: from, encoding: "utf8" }).trim();
// The app's folder in the monorepo: its build runs there and its output is under it.
const appDir = join(from, app.dir);
if (!existsSync(join(appDir, "package.json"))) {
  console.error(`${from} is not a clone of ${MONOREPO}: no ${app.dir}/package.json`);
  process.exit(2);
}
if (git("status", "--porcelain", "--untracked-files=no")) {
  console.error(`${from} has uncommitted changes; check out the exact commit to ship.`);
  process.exit(1);
}
if (!rest.includes("--no-build")) {
  // One clone serves every app: install this app's workspace (its own pnpm lockfile) the first time.
  if (!existsSync(join(appDir, "node_modules"))) execFileSync("pnpm", ["install", "--frozen-lockfile"], { cwd: appDir, stdio: "inherit" });
  const [cmd, ...args] = app.build;
  execFileSync(cmd, args, { cwd: appDir, stdio: "inherit" });
}
const out = join(appDir, app.out);
const walk = (dir) =>
  readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? walk(p) : [relative(out, p)];
  });
if (!existsSync(out)) throw new Error(`no build output at ${out}`);
const files = walk(out);
const problems = checkAppFolder(files, key, (f) => readFileSync(join(out, f), "utf8"));
const head = git("rev-parse", "HEAD");
if (!readFileSync(join(out, "BUILD.txt"), "utf8").includes(`commit: ${head}`))
  problems.push(`BUILD.txt is not from the clone's HEAD ${head} (stale build? drop --no-build)`);
if (!readFileSync(join(out, "BUILD.txt"), "utf8").includes(`path: ${app.dir}`))
  problems.push(`BUILD.txt does not name ${app.dir} (built from the wrong folder?)`);
if (problems.length) {
  console.error(`not copying ${key}:\n- ${problems.join("\n- ")}`);
  process.exit(1);
}
const target = join(site, key);
rmSync(target, { recursive: true, force: true });
cpSync(out, target, { recursive: true });
console.log(`${app.name} triki ${head.slice(0, 7)} ${app.dir} -> ${key}/ (${files.length} files)`);
// The site's service worker lists every file it saves for offline: a new build is a new list (tools/offline.mjs).
console.log(`offline: ${describe(updateOffline().manifest)}`);
