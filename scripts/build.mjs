import { readFileSync, writeFileSync } from "node:fs";

const read = path => readFileSync(new URL(`../${path}`, import.meta.url));
const images = ["night", "dawn", "stars", "moon", "fringe-below", "fringe-left"];

export const build = () =>
  images.reduce(
    (source, name) => source.replace(`__${name.toUpperCase().replace("-", "_")}__`, `data:image/png;base64,${read(`src/${name}.png`).toString("base64")}`),
    read("src/plugin.js").toString(),
  );

if (import.meta.main) writeFileSync(new URL("../desktop/plugin.js", import.meta.url), build());
