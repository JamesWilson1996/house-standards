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
