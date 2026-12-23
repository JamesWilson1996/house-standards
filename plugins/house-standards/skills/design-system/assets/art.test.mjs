import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { ART, ART_VIEWBOX, artSvg } from "./art.js";

const read = (name) => readFileSync(new URL(`./${name}`, import.meta.url), "utf8");
const FILLS = new Set(["var(--art-a)", "var(--art-b)", "var(--art-paper)"]);

test("the 29 drawings use only the three art fills, on the shared ground line, with no words or colours of their own (#179)", () => {
  assert.equal(Object.keys(ART).length, 29);
  for (const [name, markup] of Object.entries(ART)) {
    assert.ok(markup.startsWith('<path d="M-10 134h380"/>'), `${name} stands on y 134`);
    for (const [, fill] of markup.matchAll(/fill="([^"]*)"/g)) assert.ok(FILLS.has(fill), `${name}: ${fill}`);
    assert.doesNotMatch(markup, /<text|#[0-9a-f]{3}|stroke=|style=|class=/i, name);
  }
});

test("artSvg draws a hidden svg with the asked-for classes, and names a drawing it doesn't have", () => {
  const svg = artSvg("basket", { swap: true, className: "ls-blank__art" });
  assert.ok(svg.startsWith(`<svg class="ls-art ls-art--swap ls-blank__art" viewBox="${ART_VIEWBOX}"`));
  assert.ok(svg.includes('aria-hidden="true" focusable="false"') && svg.includes(ART.basket));
  assert.ok(artSvg("bowl", { square: true }).startsWith('<svg class="ls-art ls-art--square"'));
  assert.throws(() => artSvg("unicorn"), /unicorn/);
  assert.throws(() => artSvg("toString"), /toString/);
});

test("art.d.ts names every drawing", () => {
  const types = [...read("art.d.ts").matchAll(/^ {2}\| "(\w+)"/gm)].map(([, name]) => name);
  assert.deepEqual(types, Object.keys(ART));
});
