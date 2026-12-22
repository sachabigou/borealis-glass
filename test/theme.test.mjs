import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { build } from "../scripts/build.mjs";

const source = build();
const runnable = source.replace(/^import .*$/m, "const THEMES_AREA = 'themes'");
const { default: plugin } = await import(`data:text/javascript;base64,${Buffer.from(runnable).toString("base64")}`);
const registered = [];
plugin.register({ register: entry => registered.push(entry) });
const theme = registered[0].data;

const channels = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
const luminance = rgb => rgb.map(v => v / 255).map(v => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)).reduce((sum, v, i) => sum + v * [0.2126, 0.7152, 0.0722][i], 0);
const contrast = (a, b) => {
  const [high, low] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (high + 0.05) / (low + 0.05);
};
const over = (top, alpha, bottom) => top.map((v, i) => v * alpha + bottom[i] * (1 - alpha));

test("the committed plugin matches its source", () => {
  assert.equal(readFileSync(new URL("../desktop/plugin.js", import.meta.url), "utf8"), source);
});

test("one theme is registered with both modes", () => {
  assert.equal(registered.length, 1);
  assert.equal(registered[0].area, "themes");
  assert.equal(theme.name, plugin.id);
  assert.deepEqual(Object.keys(theme.colors).sort(), Object.keys(theme.darkColors).sort());
  for (const value of [theme.colors, theme.darkColors].flatMap(Object.values)) assert.match(value, /^#[0-9a-f]{6}$/);
  for (const value of [theme.terminal, theme.darkTerminal].flatMap(Object.values)) assert.match(value, /^#[0-9a-f]{6}([0-9a-f]{2})?$/);
});

test("nothing moves and nothing is fetched", () => {
  assert.doesNotMatch(source, /@keyframes|animation|requestAnimationFrame|setInterval|https?:|fetch\(|<canvas/);
});

for (const [mode, colors, terminal] of [["dawn", theme.colors, theme.terminal], ["night", theme.darkColors, theme.darkTerminal]]) {
  test(`${mode} text is readable`, () => {
    const background = channels(colors.background);
    const ink = channels(colors.foreground);
    assert.ok(contrast(ink, background) >= 12);
    for (const surface of ["background", "sidebarBackground", "card", "popover", "userBubble"]) {
      const base = channels(colors[surface]);
      assert.ok(contrast(over(ink, 0.6, base), base) >= 4.5, `quiet text on ${surface}`);
    }
    for (const [text, fill] of [["primaryForeground", "primary"], ["destructiveForeground", "destructive"], ["mutedForeground", "muted"], ["secondaryForeground", "secondary"], ["primary", "background"], ["composerRing", "background"]]) {
      assert.ok(contrast(channels(colors[text]), channels(colors[fill])) >= 4.5, `${text} on ${fill}`);
    }
    for (const [name, value] of Object.entries(terminal)) {
      if (["selectionBackground", "black", "brightBlack"].includes(name)) continue;
      assert.ok(contrast(channels(value), background) >= 4.5, `terminal ${name}`);
    }
  });
}
