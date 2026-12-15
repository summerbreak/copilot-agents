---
name: log-summary
description: Count INFO, WARN and ERROR records in a local log and show up to five warning or error lines. Use for log triage or a demo.
---

From the agent directory, run:

```bash
node .github/skills/log-summary/summary.mjs samples/app.log
```

Replace the argument with the requested file inside this directory. Quote paths.
Each nonblank line is one record. A recognized record has a non-whitespace
timestamp, a space, an uppercase INFO/WARN/ERROR level, and an optional message.
Other nonblank lines count as UNKNOWN; blank lines are ignored.
Return the actual `records`, `levels`, and `attention` fields. `attention`
contains the first five WARN/ERROR lines in file order, not a complete list.
Report failures explicitly. Do not claim a root cause from counts alone.
