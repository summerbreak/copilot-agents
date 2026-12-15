# JSON Reporter

A read-only Copilot CLI test agent. Requires Node.js and an installed,
authenticated Copilot CLI. The script uses only Node.js built-ins and no network.
Copilot itself still needs its model service.

From this directory, test without a model:

```bash
node .github/skills/json-summary/summary.mjs samples/orders.json
```

Expected: `records=4`, `totalAmount=270`,
`byStatus={"paid":2,"pending":1,"cancelled":1}`.
Input must be an array of objects with finite numeric `amount` and nonempty
string `status`. All statuses, including cancelled orders, contribute to the
total; amounts are unitless numbers. Invalid data fails with a nonzero exit.

Run the agent:

```bash
copilot --no-auto-update --trust-folder --agent json-reporter \
  --allow-tool='shell(node:*)' --disable-builtin-mcps \
  -p "Use the json-summary skill on samples/orders.json and show the result."
```

Alternatively, run `copilot` here, trust this folder, and enter `/json-summary`
or `/demo-json`. The skill is a reusable prompt and slash command;
`.claude/commands/demo-json.md` is an additional CLI-compatible command.
`AGENTS.md` also works without `--agent`. Read-only instructions are not an OS
sandbox.

Agent Studio currently accepts GitHub repository URLs, not local directories.
This folder is a local fixture, not an already imported dashboard agent.
Publishing it for dashboard use is a separate step.
