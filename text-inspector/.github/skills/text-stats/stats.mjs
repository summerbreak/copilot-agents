import { readFileSync } from "node:fs";

const file = process.argv[2];
if (!file || process.argv.length !== 3) {
  throw new Error("Usage: node .github/skills/text-stats/stats.mjs <utf8-file>");
}
const text = readFileSync(file, "utf8");
const lines = text === "" ? 0 : text.split(/\r\n|\n|\r/).length - (/(?:\r\n|\n|\r)$/.test(text) ? 1 : 0);
console.log(JSON.stringify({
  lines,
  words: text.match(/\S+/gu)?.length ?? 0,
  characters: [...text].length,
}, null, 2));
