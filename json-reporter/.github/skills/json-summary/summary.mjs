import { readFileSync } from "node:fs";

const file = process.argv[2];
if (!file || process.argv.length !== 3) {
  throw new Error("Usage: node .github/skills/json-summary/summary.mjs <json-file>");
}
const records = JSON.parse(readFileSync(file, "utf8"));
if (!Array.isArray(records)) {
  throw new Error("Expected a JSON array of orders");
}
let totalAmount = 0;
const byStatus = Object.create(null);
for (const [index, record] of records.entries()) {
  if (record === null || typeof record !== "object" || Array.isArray(record)
      || typeof record.amount !== "number" || !Number.isFinite(record.amount)
      || typeof record.status !== "string" || record.status.trim() === "") {
    throw new Error(`Invalid order at index ${index}: expected finite amount and nonempty status`);
  }
  totalAmount += record.amount;
  if (!Number.isFinite(totalAmount)) {
    throw new Error(`Total amount overflow at index ${index}`);
  }
  byStatus[record.status] = (byStatus[record.status] ?? 0) + 1;
}
console.log(JSON.stringify({ records: records.length, totalAmount, byStatus }, null, 2));
