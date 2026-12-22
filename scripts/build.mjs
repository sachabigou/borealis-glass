import { readFileSync, writeFileSync } from "node:fs";

const read = path => readFileSync(new URL(`../${path}`, import.meta.url));

export const build = () =>
  ["night", "dawn"].reduce(
    (source, sky) => source.replace(`__${sky.toUpperCase()}_SKY__`, `data:image/webp;base64,${read(`src/${sky}.webp`).toString("base64")}`),
    read("src/plugin.js").toString(),
  );

if (import.meta.main) writeFileSync(new URL("../desktop/plugin.js", import.meta.url), build());
