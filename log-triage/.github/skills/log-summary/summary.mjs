import { readFileSync } from "node:fs";

const file = process.argv[2];
if (!file || process.argv.length !== 3) {
  throw new Error("Usage: node .github/skills/log-summary/summary.mjs <log-file>");
}
const lines = readFileSync(file, "utf8").split(/\r\n|\n|\r/).filter((line) => line.trim() !== "");
const levels = { INFO: 0, WARN: 0, ERROR: 0, UNKNOWN: 0 };
const attention = [];
for (const line of lines) {
  const level = /^\S+\s+(INFO|WARN|ERROR)(?:\s|$)/.exec(line)?.[1] ?? "UNKNOWN";
  levels[level] += 1;
  if ((level === "WARN" || level === "ERROR") && attention.length < 5) {
    attention.push(line);
  }
}
console.log(JSON.stringify({ records: lines.length, levels, attention }, null, 2));
