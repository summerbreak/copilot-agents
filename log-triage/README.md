# Log Triage

A read-only Copilot CLI test agent. Requires Node.js and an installed,
authenticated Copilot CLI. The analysis script needs no packages or network;
Copilot itself still needs its model service.

From this directory, test without a model:

```bash
node .github/skills/log-summary/summary.mjs samples/app.log
```

Expected: `records=8`, `INFO=3`, `WARN=2`, `ERROR=2`, `UNKNOWN=1`,
and four `attention` lines. Only the first five warning/error lines are returned.
Blank lines are ignored. Recognized lines use `timestamp LEVEL message`.

Run the agent:

```bash
copilot --no-auto-update --trust-folder --agent log-triage \
  --allow-tool='shell(node:*)' --disable-builtin-mcps \
  -p "Use the log-summary skill on samples/app.log and show the result."
```

Alternatively, run `copilot` here, trust this folder, and enter `/log-summary`
or `/demo-logs`. The skill is a reusable prompt and slash command;
`.claude/commands/demo-logs.md` is an additional CLI-compatible command.
`AGENTS.md` also works without `--agent`. Read-only instructions are guidance,
not an OS sandbox.

Agent Studio currently accepts GitHub repository URLs, not local directories.
This folder is a local fixture, not an already imported dashboard agent.
Publishing it for dashboard use is a separate step.
