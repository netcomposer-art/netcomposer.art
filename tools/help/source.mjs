// "Source on GitHub" on each Help page: the folders of netcomposer-art/triki that hold that part's code.
// triki is private until the open-source launch (Jan 20, 2027), so the links stay off until then (Peter, 2026-12-14:
// "add now, hidden until launch"). At launch: set SOURCE_LIVE to true and run `node tools/help/build.mjs`.
export const SOURCE_LIVE = false;

export const REPO = "https://github.com/netcomposer-art/triki";

/** Each page's folders in triki, the main one first. Pages without code of their own link to the whole repository. */
export const SOURCE = {
  index: [""],
  studio: ["apps/studio"],
  astrid: ["apps/astrid"],
  petra: ["apps/petra"],
  olive: ["apps/olive"],
  nyx: ["apps/nyx"],
  lucy: ["apps/lucy"],
  calliope: ["apps/calliope", "packages/nc-notes"],
  vane: ["apps/vane"],
  lupa: ["apps/lupa"],
  olga: ["apps/olga"],
  layers: ["apps/layers"],
  aria: ["apps/aria", "packages/nc-situation"],
  effects: ["packages/nc-fx"],
  glossary: [""],
  troubleshooting: [""],
};

/** The link to one folder (or the repository, for ""), on the main branch. */
export const sourceUrl = (path) => (path ? `${REPO}/tree/main/${path}` : REPO);

/** The line under a page's title, or "" while the links are off. */
export function sourceLine(slug, live = SOURCE_LIVE) {
  const paths = SOURCE[slug];
  if (!live || !paths) return "";
  const links = paths.map((p) => `<a href="${sourceUrl(p)}">${p || "netcomposer-art/triki"}</a>`).join(", ");
  return `<p class="source">Source on GitHub: ${links}</p>`;
}
