// Tests for the shipped CSS: it loads nothing from another origin, and fonts.css points at files that ship.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";

const read = (name) => readFileSync(new URL(`./${name}`, import.meta.url), "utf8");
const OTHER_ORIGIN = /(?:@import|url\()\s*["']?\s*(?:https?:)?\/\//i;

test("bundle.css, tokens.css and fonts.css load nothing from another origin (#112)", () => {
  for (const file of ["bundle.css", "tokens.css", "fonts.css"]) {
    assert.doesNotMatch(read(file), OTHER_ORIGIN, file);
  }
});

test("every font file fonts.css names ships beside it", () => {
  const urls = [...read("fonts.css").matchAll(/url\("\.\/([^"]+)"\)/g)].map((m) => m[1]);
  assert.ok(urls.length > 0);
  for (const path of urls) assert.ok(existsSync(new URL(`./${path}`, import.meta.url)), path);
});

test("the variable fonts cover every weight the type scale uses", () => {
  const tokens = JSON.parse(read("tokens.json"));
  const weights = tokens.type.groups.flatMap((g) => g.styles.map((s) => Number(s.fontWeight)));
  const ranges = [...read("fonts.css").matchAll(/font-family: Figtree;[\s\S]*?font-weight: (\d+) (\d+);/g)].map((m) => [Number(m[1]), Number(m[2])]);
  assert.ok(ranges.length > 0);
  for (const w of weights) assert.ok(ranges.every(([lo, hi]) => w >= lo && w <= hi), `weight ${w}`);
});

test("before data-theme is set, tokens.css and bundle.css follow the OS, so the launch draws in the right theme (#146)", () => {
  assert.match(read("tokens.css"), /@media \(prefers-color-scheme: dark\) \{\s*:root:not\(\[data-theme\]\) \{\s*--bg: var\(--mist-950\);/);
  assert.match(read("bundle.css"), /@media \(prefers-color-scheme: dark\) \{ :root:not\(\[data-theme\]\) \{ color-scheme: dark; \} \}/);
});

test("the launch shows only in an installed app and keeps its mark in forced colours (#146)", () => {
  const bundle = read("bundle.css");
  assert.match(bundle, /\.ls-launch \{[^}]*display: none;/);
  assert.match(bundle, /@media \(display-mode: standalone\)[^{]*\{ \.ls-launch \{ display: grid; \} \}/);
  // After the launch's own fills, which have the same specificity.
  const fills = bundle.indexOf(".ls-launch__mark .ls-mark-sage { fill");
  const forced = bundle.indexOf(".ls-launch__mark :is(.ls-mark-lilac, .ls-mark-sage) { fill: CanvasText; }");
  assert.ok(fills > 0 && forced > fills);
  // Each leaf grows over motion-launch; sage starts halfway through lilac.
  assert.match(bundle, /\.ls-launch__mark path \{[^}]*animation: ls-launch-leaf var\(--motion-launch\)/);
  assert.match(bundle, /\.ls-launch__mark \.ls-mark-sage \{ animation-delay: calc\(var\(--motion-launch\) \/ 2\); \}/);
});

// ---------- #119: more contrast when the reader asks for it ----------
const tokens = JSON.parse(read("tokens.json"));
const byName = new Map([...tokens.color.tokens].map((t) => [t.name, t]));
// A token's hex in a theme, following {references} through other tokens.
const hexOf = (value, theme) => {
  const raw = typeof value === "string" ? value : value[theme] ?? value.light;
  return raw.startsWith("{") ? hexOf(byName.get(raw.slice(1, -1)).value, theme) : raw;
};
const luminance = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};
const THEMES = ["light", "dark"];
const SURFACES = ["bg", "surface", "surface-sunken"];
const raisedOn = (name, theme, surface) => ratio(hexOf(byName.get(name).moreContrast, theme), hexOf(byName.get(surface).value, theme));
const normalOn = (name, theme, surface) => ratio(hexOf(byName.get(name).value, theme), hexOf(byName.get(surface).value, theme));

test("under prefers-contrast: more, every raised colour stands further from bg, surface and surface-sunken in both themes", () => {
  const raised = tokens.color.tokens.filter((t) => t.moreContrast);
  assert.deepEqual(raised.map((t) => t.name), ["line", "ink-muted", "chart-grid"]);
  for (const { name } of raised)
    for (const theme of THEMES)
      for (const surface of SURFACES) {
        const label = `${name} on ${surface} (${theme})`;
        assert.ok(raisedOn(name, theme, surface) > normalOn(name, theme, surface), label);
      }
});

test("raised ink-muted reaches 7:1 and raised line 3:1, the AAA text and non-text levels", () => {
  for (const theme of THEMES)
    for (const surface of SURFACES) {
      assert.ok(raisedOn("ink-muted", theme, surface) >= 7, `ink-muted on ${surface} (${theme}): ${raisedOn("ink-muted", theme, surface).toFixed(2)}`);
      assert.ok(raisedOn("line", theme, surface) >= 3, `line on ${surface} (${theme}): ${raisedOn("line", theme, surface).toFixed(2)}`);
    }
});

test("tokens.css raises the colours and widens the focus ring under prefers-contrast: more, OS dark included", () => {
  const css = read("tokens.css");
  assert.match(css, /@media \(prefers-contrast: more\) \{\s*:root, \[data-theme="light"\] \{[^}]*--focus-ring-width: 3px;/);
  assert.match(css, /@media \(prefers-contrast: more\) and \(prefers-color-scheme: dark\) \{\s*:root:not\(\[data-theme\]\) \{[^}]*--ink-muted: var\(--mist-300\);/);
  assert.doesNotMatch(read("bundle.css"), /2px solid var\(--focus-ring\)/, "every ring reads --focus-ring-width");
});

// The rules below are pinned as exact text: a rename or a dropped rule fails here before an app finds it.
const bundleHas = (...rules) => {
  const bundle = read("bundle.css");
  for (const rule of rules) assert.ok(bundle.includes(rule), rule);
  return bundle;
};
const inside = (bundle, query, rule) => {
  const at = bundle.indexOf(rule);
  assert.ok(at > 0, rule);
  assert.ok(bundle.lastIndexOf(query, at) > 0, `${rule} sits in ${query}`);
};

test("a pressed toggle button looks chosen like a chip, and keeps a system colour in forced colours (#153)", () => {
  const bundle = bundleHas(
    '.ls-btn[aria-pressed="true"] { background: var(--accent-soft); color: var(--on-accent-soft); border-color: var(--accent-soft); }',
    '.ls-btn[aria-pressed="true"]:not(:disabled, [aria-disabled="true"]):active',
  );
  inside(bundle, "@media (forced-colors: active)", '.ls-chip:is([aria-pressed="true"], .ls-chip--active), .ls-btn[aria-pressed="true"],');
});

test("toasts stand above the selection bar, on a phone and on wider screens (#154)", () => {
  bundleHas(
    ":root:has(.ls-selectbar) .ls-toasts { bottom: calc(var(--space-5) + env(safe-area-inset-bottom) + var(--ls-timers-room, 0px) + var(--toast-min-height) + var(--space-2)); }",
    "bottom: calc(var(--tabbar-height) + env(safe-area-inset-bottom) + var(--space-2) + var(--ls-above-tabbar, 0px) + var(--toast-min-height) + var(--space-2)); }",
  );
});

test("only an empty state's own icon is sized, so an icon inside its button keeps the button's size", () => {
  const bundle = bundleHas(".ls-empty > svg { width: 32px; height: 32px; color: var(--ink-muted); }");
  assert.ok(!bundle.includes(".ls-empty svg {"));
});

test("on a phone the floating primary is round when it has an icon, steps aside and lifts above a docked quick add (#156)", () => {
  const bundle = bundleHas(
    ":root:has(.ls-tabbar) .ls-page-header__primary:has(> svg) { width: var(--fab-height); padding: 0; gap: 0; border-radius: 50%; font-size: 0; }",
    ":root:has(.ls-tabbar) .ls-page-header__primary.ls-page-header__primary--away { translate: 0 calc(",
    ":root:has(.ls-tabbar):has(.ls-empty--start, .ls-blank--start) .ls-page-header__primary { display: none; }",
    ":root:has(.ls-tabbar):has(.ls-quickadd--dock) { --ls-dock-room: var(--dock-height); }",
    ":root:has(.ls-tabbar) .ls-quickadd--dock { position: fixed;",
  );
  inside(bundle, "@media (max-width: 640px) and (prefers-reduced-motion: reduce)", ".ls-page-header__primary.ls-page-header__primary--away { translate: none; }");
  const sizes = Object.fromEntries(JSON.parse(read("tokens.json")).size.tokens.map((t) => [t.name, t.value]));
  assert.equal(sizes["fab-height"], "56px");
  assert.equal(sizes["dock-height"], "60px");
});

test("the filter bar's search carries its icon and takes a line of its own on a phone (#155)", () => {
  const bundle = bundleHas(".ls-filterbar__find > svg { position: absolute;");
  inside(bundle, "@media (max-width: 640px)", ".ls-filterbar__find { flex-basis: 100%; }");
});

test("the week groups a slot with its action and folds empty past days below 1100px (#158)", () => {
  const bundle = bundleHas(".ls-week__slot-group { display: flex;", ".ls-week__fold { display: none; }");
  inside(bundle, "@media (max-width: 1099px)", '.ls-week:has(.ls-week__fold-toggle[aria-expanded="false"]) .ls-week__day--folded { display: none; }');
});

test("a top bar that names its parent replaces the header's area link, and an empty list lead keeps its width (#157)", () => {
  bundleHas(
    ".ls-topbar__parent { min-width: 0; overflow: hidden; text-overflow: ellipsis;",
    ".ls-main:has(> .ls-topbar .ls-topbar__parent) a.ls-page-header__area { display: none; }",
    ".ls-list__lead--empty { width: 44px; }",
  );
});

// ---------- 1.16.0 ----------
test("today's date in the week is a filled circle on a phone, and the end days round to the week's corners (#168, #172)", () => {
  const bundle = read("bundle.css");
  assert.ok(bundle.includes(".ls-week { --ls-week-corner: calc(var(--radius-lg) - 1px); }"));
  assert.match(bundle, /@media \(max-width: 1099px\) \{[\s\S]*?\.ls-week__day--today \.ls-week__dnum \{ background: var\(--accent\); color: var\(--on-accent\); \}/);
});

test("a checkbox and a switch keep their size beside long text (#176), and a drag handle has room for its icon (#167)", () => {
  const bundle = read("bundle.css");
  for (const control of [".ls-check input", ".ls-switch input"]) assert.ok(bundle.includes(`${control} { appearance: none; flex: none;`), control);
  assert.match(bundle, /\.ls-list__lead > \.ls-drag-handle \{[^}]*padding-inline: 0;/);
});

test("running timers have one height, in the tokens, that everything above them reads (#165)", () => {
  const { size } = JSON.parse(read("tokens.json"));
  const names = size.tokens.map((token) => token.name);
  assert.ok(names.includes("timer-height"));
  const bundle = read("bundle.css");
  assert.match(bundle, /--ls-timers-room: calc\(var\(--ls-timers-height\) \+ var\(--space-2\)\);/);
  assert.match(bundle, /\.ls-toasts \{[^}]*var\(--ls-timers-room, 0px\)/);
  assert.match(bundle, /\.ls-selectbar \{[^}]*var\(--ls-timers-room, 0px\)/);
  assert.ok(bundle.includes(".ls-timerbar { view-transition-name: ls-timerbar; }"));
});

test("a page with a board, an open split or a wide table stops at wide-width (#170)", () => {
  const bundle = read("bundle.css");
  assert.ok(bundle.includes(":root:has(.ls-main--wide, .ls-main .ls-board) { --ls-page-width: var(--wide-width); }"));
  assert.doesNotMatch(bundle, /\.ls-main[^{]*\{ max-width: none; \}/);
});

test("an open list undoes the corners its rows get in a box, so its rules come later (#178)", () => {
  const bundle = read("bundle.css");
  assert.ok(bundle.indexOf(".ls-list--open > .ls-list__row {") > bundle.indexOf(".ls-list__row:only-child {"));
});

test("a finished step's tick is sage, and one that selects a row stays lilac (#179)", () => {
  assert.ok(read("bundle.css").includes(":is(.ls-checklist, .ls-list__row--done) .ls-check:not(.ls-list__select) input:checked { background: var(--success-ink); border-color: var(--success-ink); }"));
});

test("a line drawing keeps its line and drops its fills in forced colours (#179)", () => {
  const bundle = read("bundle.css");
  assert.ok(bundle.indexOf("--art-a: Canvas; --art-b: Canvas; --art-paper: Canvas;") > bundle.indexOf(".ls-art--swap { --art-a: var(--accent-soft-pressed)"));
});
