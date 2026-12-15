---
name: json-summary
description: Validate and summarize a local JSON array of orders with amount and status fields. Use for order totals, status counts or a demo.
---

From the agent directory, run:

```bash
node .github/skills/json-summary/summary.mjs samples/orders.json
```

Replace the final argument with the requested file inside this directory.
Quote paths. The input must be an array of objects, each with a finite numeric
`amount` and a nonempty string `status`. Amounts are unitless numbers, not money
with currency rounding. Empty arrays produce zero records, zero total and no
statuses. Return the actual `records`, `totalAmount`, and `byStatus` JSON fields.
If parsing or validation fails, report the error; do not repair the input.
