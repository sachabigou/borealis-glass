import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { build } from "../scripts/build.mjs";

const source = build();
const runnable = source.replace(/^import .*$/m, "const THEMES_AREA = 'themes'");
const { default: plugin } = await import(`data:text/javascript;base64,${Buffer.from(runnable).toString("base64")}`);
const registered = [];
plugin.register({ register: entry => registered.push(entry) });
const [landscape, plain] = registered.map(entry => entry.data);
const theme = landscape;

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

const inks = name => {
  const file = readFileSync(new URL(`../src/${name}.png`, import.meta.url));
  const at = file.indexOf("PLTE");
  const alphas = file.indexOf("tRNS");
  return Array.from({ length: file.readUInt32BE(alphas - 4) }, (_, i) => ({ color: [...file.subarray(at + 4 + i * 3, at + 7 + i * 3)], alpha: file[alphas + 4 + i] / 255 }));
};

test("two themes share the same colors in both modes", () => {
  assert.deepEqual(registered.map(entry => entry.area), ["themes", "themes"]);
  assert.deepEqual([landscape.name, plain.name], ["borealis-glass", "borealis-glass-plain"]);
  for (const key of ["colors", "darkColors", "terminal", "darkTerminal"]) assert.deepEqual(landscape[key], plain[key]);
  assert.deepEqual(Object.keys(theme.colors).sort(), Object.keys(theme.darkColors).sort());
  for (const value of [theme.colors, theme.darkColors].flatMap(Object.values)) assert.match(value, /^#[0-9a-f]{6}$/);
  for (const value of [theme.terminal, theme.darkTerminal].flatMap(Object.values)) assert.match(value, /^#[0-9a-f]{6}([0-9a-f]{2})?$/);
});

test("only the main theme carries the landscape", () => {
  assert.ok(landscape.customCSS.startsWith(plain.customCSS));
  assert.match(landscape.customCSS, /--borealis-scene/);
  assert.doesNotMatch(plain.customCSS, /--borealis-scene/);
  assert.doesNotMatch(source, /__[A-Z_]+__/);
});

test("nothing moves and nothing is fetched", () => {
  assert.doesNotMatch(source, /@keyframes|animation|requestAnimationFrame|setInterval|https?:|fetch\(|<canvas/);
});

for (const [mode, colors, terminal, layers] of [["dawn", theme.colors, theme.terminal, ["dawn"]], ["night", theme.darkColors, theme.darkTerminal, ["night", "stars", "moon"]]]) {
  test(`${mode} text is readable`, () => {
    const background = channels(colors.background);
    const ink = channels(colors.foreground);
    assert.ok(contrast(ink, background) >= 12);
    for (const surface of ["background", "sidebarBackground", "card", "popover", "userBubble"]) {
      const base = channels(colors[surface]);
      assert.ok(contrast(over(ink, 0.6, base), base) >= 4.5, `quiet text on ${surface}`);
    }
    for (const [text, fill] of [["primaryForeground", "primary"], ["destructiveForeground", "destructive"], ["mutedForeground", "muted"], ["secondaryForeground", "secondary"], ["primary", "background"]]) {
      assert.ok(contrast(channels(colors[text]), channels(colors[fill])) >= 4.5, `${text} on ${fill}`);
    }
    assert.ok(contrast(channels(colors.composerRing), background) >= 3);
    for (const { color, alpha } of layers.flatMap(inks)) {
      const pixel = over(color, alpha, background);
      assert.ok(contrast(ink, pixel) >= 9, `text over ${color}`);
      assert.ok(contrast(over(ink, 0.7, pixel), pixel) >= 4.5, `quiet text over ${color}`);
      assert.ok(contrast(channels(colors.primary), pixel) >= 3, `accent over ${color}`);
    }
    for (const [name, value] of Object.entries(terminal)) {
      if (["selectionBackground", "black", "brightBlack"].includes(name)) continue;
      assert.ok(contrast(channels(value), background) >= 4.5, `terminal ${name}`);
    }
  });
}
