import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { deflateSync } from "node:zlib";

const WIDTH = 1600;
const HEIGHT = 1100;
const SAMPLES = 9000;
const TAU = Math.PI * 2;

const random = seed => {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

const noise = seed => {
  const next = random(seed);
  const table = Float64Array.from({ length: 1024 }, next);
  return x => {
    const cell = Math.floor(x);
    const f = x - cell;
    const s = f * f * (3 - 2 * f);
    return table[cell & 1023] * (1 - s) + table[(cell + 1) & 1023] * s;
  };
};

const fractal = seed => {
  const base = noise(seed);
  return x => (base(x) * 4 + base(x * 2.1 + 17) * 2 + base(x * 4.3 + 53)) / 7;
};

const smooth = (from, to, x) => {
  const t = Math.min(1, Math.max(0, (x - from) / (to - from)));
  return t * t * (3 - 2 * t);
};

const curtain = (light, { seed, level, slope, sway, rise, gain, hues }) => {
  const drift = fractal(seed);
  const rays = fractal(seed + 1);
  const reach = fractal(seed + 2);
  const phase = random(seed + 3)();
  for (let i = 0; i < SAMPLES; i++) {
    const t = i / SAMPLES;
    const x = (-0.12 + 1.24 * t + sway * Math.sin(TAU * (2.2 * t + phase)) + sway * 0.55 * Math.sin(TAU * (5.3 * t + phase * 3))) * WIDTH;
    if (x < 0 || x >= WIDTH - 1) continue;
    const foot = (level + slope * (t - 0.5) + 0.11 * (drift(t * 5) - 0.5) + 0.035 * Math.sin(TAU * (2.2 * t + phase + 0.2))) * HEIGHT;
    const height = rise * (0.45 + 1.1 * reach(t * 9)) * HEIGHT;
    const power = gain * (0.12 + 1.9 * Math.pow(rays(t * 110), 2.2)) * (0.35 + 0.65 * reach(t * 4 + 9)) * (WIDTH / SAMPLES);
    const column = Math.floor(x);
    const share = x - column;
    const top = Math.max(0, Math.floor(foot - height * 3.2));
    const bottom = Math.min(HEIGHT - 1, Math.ceil(foot + height * 0.12));
    for (let y = top; y <= bottom; y++) {
      const h = (foot - y) / height;
      const glow = h >= 0 ? Math.exp(-h * 1.25) * smooth(3.2, 1.6, h) : smooth(-0.12, 0, h);
      const mixTop = smooth(0.15, 1.5, h);
      const mixMid = smooth(0, 0.55, h);
      for (let c = 0; c < 3; c++) {
        const hue = (hues[0][c] * (1 - mixMid) + hues[1][c] * mixMid) * (1 - mixTop) + hues[2][c] * mixTop;
        const value = power * glow * hue;
        light[(y * WIDTH + column) * 3 + c] += value * (1 - share);
        light[(y * WIDTH + column + 1) * 3 + c] += value * share;
      }
    }
  }
};

const blur = (light, radius, horizontal) => {
  const weights = Array.from({ length: radius * 2 + 1 }, (_, i) => Math.exp(-(((i - radius) / (radius / 2.2)) ** 2) / 2));
  const total = weights.reduce((a, b) => a + b, 0);
  const out = new Float32Array(light.length);
  for (let y = 0; y < HEIGHT; y++) {
    for (let x = 0; x < WIDTH; x++) {
      for (let c = 0; c < 3; c++) {
        let sum = 0;
        for (let k = -radius; k <= radius; k++) {
          const px = horizontal ? Math.min(WIDTH - 1, Math.max(0, x + k)) : x;
          const py = horizontal ? y : Math.min(HEIGHT - 1, Math.max(0, y + k));
          sum += light[(py * WIDTH + px) * 3 + c] * weights[k + radius];
        }
        out[(y * WIDTH + x) * 3 + c] = sum / total;
      }
    }
  }
  return out;
};

const crc = bytes => {
  let value = ~0;
  for (const byte of bytes) {
    value ^= byte;
    for (let k = 0; k < 8; k++) value = (value >>> 1) ^ (0xedb88320 & -(value & 1));
  }
  return ~value >>> 0;
};

const png = rgba => {
  const chunk = (type, data) => {
    const body = Buffer.concat([Buffer.from(type), data]);
    const out = Buffer.alloc(body.length + 8);
    out.writeUInt32BE(data.length, 0);
    body.copy(out, 4);
    out.writeUInt32BE(crc(body), body.length + 4);
    return out;
  };
  const header = Buffer.alloc(13);
  header.writeUInt32BE(WIDTH, 0);
  header.writeUInt32BE(HEIGHT, 4);
  header.set([8, 6, 0, 0, 0], 8);
  const rows = Buffer.alloc((WIDTH * 4 + 1) * HEIGHT);
  for (let y = 0; y < HEIGHT; y++) Buffer.from(rgba.buffer, y * WIDTH * 4, WIDTH * 4).copy(rows, y * (WIDTH * 4 + 1) + 1);
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk("IHDR", header), chunk("IDAT", deflateSync(rows)), chunk("IEND", Buffer.alloc(0))]);
};

const linear = hex => [1, 3, 5].map(i => (parseInt(hex.slice(i, i + 2), 16) / 255) ** 2.2);

const skies = {
  night: {
    strength: 0.32,
    depth: 1,
    curtains: [
      { seed: 41, level: 0.4, slope: -0.16, sway: 0.042, rise: 0.17, gain: 1.5, hues: ["#4fe8a6", "#2fc4b8", "#6f5cf0"] },
      { seed: 7, level: 0.62, slope: 0.12, sway: 0.055, rise: 0.12, gain: 0.55, hues: ["#38d6b0", "#3a9fd8", "#8a62ea"] },
    ],
  },
  dawn: {
    strength: 0.46,
    depth: 0.8,
    curtains: [
      { seed: 41, level: 0.4, slope: -0.16, sway: 0.042, rise: 0.17, gain: 1.5, hues: ["#4fae97", "#6f9fd2", "#a98ad0"] },
      { seed: 7, level: 0.62, slope: 0.12, sway: 0.055, rise: 0.12, gain: 0.55, hues: ["#ee93a6", "#dc9fc4", "#a493dc"] },
    ],
  },
};

const folder = mkdtempSync(join(tmpdir(), "borealis-"));
for (const [name, { strength, depth, curtains }] of Object.entries(skies)) {
  let light = new Float32Array(WIDTH * HEIGHT * 3);
  for (const settings of curtains) curtain(light, { ...settings, hues: settings.hues.map(linear) });
  light = blur(light, 5, true);
  const halo = blur(blur(light, 40, true), 40, false);
  const rgba = new Uint8Array(WIDTH * HEIGHT * 4);
  for (let i = 0; i < WIDTH * HEIGHT; i++) {
    const color = [0, 1, 2].map(c => 1 - Math.exp(-(light[i * 3 + c] * 0.8 + halo[i * 3 + c] * 0.7)));
    const peak = Math.max(...color, 1e-5);
    const alpha = ((1 - Math.exp(-2.4 * peak ** (1 / 2.2))) / (1 - Math.exp(-2.4))) * strength;
    for (let c = 0; c < 3; c++) rgba[i * 4 + c] = Math.round(255 * depth * (color[c] / peak) ** (1 / 2.2));
    rgba[i * 4 + 3] = Math.round(255 * alpha);
  }
  const source = join(folder, `${name}.png`);
  writeFileSync(source, png(rgba));
  execFileSync("cwebp", ["-quiet", "-q", "92", "-exact", "-sharp_yuv", "-m", "6", "-resize", "900", "0", source, "-o", new URL(`../src/${name}.webp`, import.meta.url).pathname]);
}
rmSync(folder, { recursive: true });
