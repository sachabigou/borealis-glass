import { writeFileSync } from "node:fs";
import { deflateSync } from "node:zlib";

const TAU = Math.PI * 2;
const WIDTH = 960;
const HEIGHT = 224;
const SHORE = 162;
const STARS = [640, 180];
const MOON = 25;
const INK = 0.16;

const themes = {
  night: { inks: ["#413553", "#2873a4", "#6de4b7", "#a5e4c3"], ridges: [0.42, 0.24, 0.05], glow: 1, lamp: "disc" },
  dawn: { inks: ["#f7a9cb", "#ee5f9d", "#0d7c6c", "#ee5f9d"], ridges: [1.05, 1.5, 3], glow: 0.62, lamp: "sun" },
};

const random = seed => {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

const loop = (seed, knots) => {
  const next = random(seed);
  const values = Float64Array.from({ length: knots }, next);
  return x => {
    const at = (((x / WIDTH) % 1) + 1) % 1 * knots;
    const cell = Math.floor(at);
    const f = at - cell;
    const s = f * f * (3 - 2 * f);
    return values[cell % knots] * (1 - s) + values[(cell + 1) % knots] * s;
  };
};

const ridge = (seed, knots, foot, rise) => {
  const next = random(seed);
  const peaks = Array.from({ length: knots }, (_, i) => ({ x: ((i + 0.2 + next() * 0.6) / knots) * WIDTH, y: 0.45 + next() * 0.55, spread: (WIDTH / knots) * (0.55 + next() * 0.4) }));
  const crumbs = loop(seed + 1, knots * 9);
  return x => {
    let height = 0;
    for (const peak of peaks) {
      const away = Math.abs(((x - peak.x + WIDTH * 1.5) % WIDTH) - WIDTH / 2) / peak.spread;
      height = Math.max(height, peak.y * Math.max(0, 1 - away) ** 1.35 + 0.16 * Math.exp(-away * away));
    }
    return Math.round(foot - rise * height - 3 * crumbs(x));
  };
};

const bayer = size => {
  if (size === 1) return [[0]];
  const half = bayer(size / 2);
  return Array.from({ length: size }, (_, y) => Array.from({ length: size }, (_, x) => 4 * half[y % (size / 2)][x % (size / 2)] + [[0, 2], [3, 1]][Math.floor(y / (size / 2))][Math.floor(x / (size / 2))]));
};
const grid = bayer(8);
const dither = (level, x, y) => Math.floor(level + (grid[y & 7][x & 7] + 0.5) / 64);

const crc = bytes => {
  let value = ~0;
  for (const byte of bytes) {
    value ^= byte;
    for (let k = 0; k < 8; k++) value = (value >>> 1) ^ (0xedb88320 & -(value & 1));
  }
  return ~value >>> 0;
};

const chunk = (type, data) => {
  const body = Buffer.concat([Buffer.from(type), data]);
  const out = Buffer.alloc(body.length + 8);
  out.writeUInt32BE(data.length, 0);
  body.copy(out, 4);
  out.writeUInt32BE(crc(body), body.length + 4);
  return out;
};

const png = (width, height, cells, inks, ink = INK) => {
  const header = Buffer.alloc(13);
  header.writeUInt32BE(width, 0);
  header.writeUInt32BE(height, 4);
  header.set([4, 3, 0, 0, 0], 8);
  const stride = Math.ceil(width / 2) + 1;
  const rows = Buffer.alloc(stride * height);
  for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) rows[y * stride + 1 + (x >> 1)] |= cells[y * width + x] << (x & 1 ? 0 : 4);
  const palette = Buffer.from(["#000000", ...inks].flatMap(ink => [1, 3, 5].map(i => parseInt(ink.slice(i, i + 2), 16))));
  const opacity = Buffer.from([0, ...inks.map(() => Math.round(255 * ink))]);
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk("IHDR", header), chunk("PLTE", palette), chunk("tRNS", opacity), chunk("IDAT", deflateSync(rows, { level: 9 })), chunk("IEND", Buffer.alloc(0))]);
};

const curtain = loop(311, 66);
const streaks = loop(641, 150);
const folds = loop(97, 30);
const breath = loop(53, 13);
const hem = loop(29, 21);
const ridges = [ridge(12, 9, 142, 36), ridge(77, 11, 156, 30), ridge(5, 8, SHORE + 6, 24)];

const light = (x, y) => {
  const lit = Math.min(1, Math.max(0, (curtain(x) - 0.18) / 0.4));
  const power = 0.2 + 0.72 * lit * lit * (3 - 2 * lit) * (0.55 + 0.75 * folds(x)) * (0.84 + 0.32 * streaks(x)) + 0.16 * breath(x);
  const heart = 108 + 10 * (hem(x) - 0.5);
  const above = Math.max(0, heart - y) / (30 + 24 * folds(x) + 14 * breath(x));
  const below = Math.max(0, y - heart) / 44;
  return 2.2 * power * Math.exp(-(above ** 1.25)) * (1 - 0.5 * Math.min(1, below)) * Math.min(1, y / 40) + 0.34 * Math.exp(-above * 0.8) * Math.min(1, y / 40);
};

const scene = ({ ridges: tones, glow, lamp }) => {
  const cells = new Uint8Array(WIDTH * HEIGHT);
  const put = (x, y, ink) => (cells[y * WIDTH + x] = ink);
  const sky = (x, y) => {
    let level = light(x, y) * glow;
    if (lamp === "sun") {
      const away = Math.hypot(x - WIDTH * 0.7, (y - 122) * 1.02);
      if (away < 23) return 1 + dither(0.92 - Math.max(0, y - 122) / 60, x, y);
      level = Math.max(level, 1.05 - away / 84);
    }
    return Math.min(3, Math.max(0, dither(level, x, y)));
  };
  for (let x = 0; x < WIDTH; x++) {
    const tops = ridges.map(at => at(x));
    for (let y = 0; y < SHORE; y++) {
      const layer = tops.findLastIndex(top => y >= top);
      const fade = layer < 0 ? 0 : tones[layer] < 1 ? tones[layer] + (layer === 2 ? 0.08 : 0.4) * Math.min(1, (y - tops[layer]) / 24) : tones[layer];
      put(x, y, layer < 0 ? sky(x, y) : Math.min(3, dither(fade, x, y)));
    }
  }
  const ripple = random(404);
  for (let y = SHORE; y < HEIGHT; y++) {
    const depth = (y - SHORE) / (HEIGHT - SHORE);
    if (y % 2) continue;
    for (let x = 0; x < WIDTH; ) {
      const run = 3 + Math.floor(ripple() ** 2 * (18 + 40 * depth));
      const slip = Math.round((ripple() - 0.5) * 6 * depth);
      const calm = ripple() < 0.03 + 0.04 * depth;
      for (let k = 0; k < run && x < WIDTH; k++, x++) {
        const mirror = SHORE - 1 - Math.round((y - SHORE) * 1.35);
        const source = cells[Math.max(0, mirror) * WIDTH + ((x + slip + WIDTH) % WIDTH)];
        const above = light(x + slip, Math.max(0, mirror)) * glow;
        const level = depth > 0.55 && source > 1 && tones[0] < 1 ? 1 + dither(Math.min(0.8, above - 1) * (depth - 0.4) * 1.6, x, y) : dither(0.34 + 0.24 * depth, x, y);
        put(x, y, calm ? 1 : Math.min(tones[0] < 1 ? 2 : 3, level));
      }
    }
  }
  return png(WIDTH, HEIGHT, cells, themes[tones[0] < 1 ? "night" : "dawn"].inks);
};

const stars = inks => {
  const [width, height] = STARS;
  const cells = new Uint8Array(width * height);
  const next = random(2077);
  for (let i = 0; i < 44; i++) cells[Math.floor(next() * height) * width + Math.floor(next() * width)] = 3;
  return png(width, height, cells, inks);
};

const moon = inks => {
  const cells = new Uint8Array(MOON * MOON);
  const next = random(18);
  const centre = (MOON - 1) / 2;
  const craters = Array.from({ length: 5 }, () => ({ x: 4 + next() * 16, y: 4 + next() * 16, r: 0.7 + next() * 1.3 }));
  for (let y = 0; y < MOON; y++) for (let x = 0; x < MOON; x++) {
    if (Math.hypot(x - centre, y - centre) > centre - 0.4) continue;
    cells[y * MOON + x] = craters.some(c => Math.hypot(x - c.x, y - c.y) < c.r) ? 3 : 4;
  }
  return png(MOON, MOON, cells, inks);
};

const fringe = upright => {
  const cells = new Uint8Array(32);
  const steps = [1, 2, 4, 8];
  for (let depth = 0; depth < 4; depth++) for (let along = depth; along < 8; along += steps[depth]) cells[upright ? along * 4 + 3 - depth : depth * 8 + along] = 1;
  return png(upright ? 4 : 8, upright ? 8 : 4, cells, ["#000000"], 1);
};

const save = (name, data) => writeFileSync(new URL(`../src/${name}.png`, import.meta.url), data);
for (const [name, theme] of Object.entries(themes)) save(name, scene(theme));
save("stars", stars(themes.night.inks));
save("moon", moon(themes.night.inks));
save("fringe-below", fringe(false));
save("fringe-left", fringe(true));
