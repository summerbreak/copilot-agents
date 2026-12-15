# Text Inspector

A read-only Copilot CLI test agent. Requires Node.js and an installed,
authenticated Copilot CLI. No npm install or network access is needed by the
analysis script; Copilot itself still needs its model service.

From this directory, test the script without calling a model:

```bash
node .github/skills/text-stats/stats.mjs samples/notes.txt
```

Expected: `lines=2`, `words=8`, `characters=45`.

Run the agent:

```bash
copilot --no-auto-update --trust-folder --agent text-inspector \
  --allow-tool='shell(node:*)' --disable-builtin-mcps \
  -p "Use the text-stats skill on samples/notes.txt and show the result."
```

Alternatively, run `copilot` here, trust this folder, and enter `/text-stats`
or `/demo-text`. The skill is both a reusable prompt and a slash command.
The custom command lives in `.claude/commands/`, a format Copilot CLI supports.
`AGENTS.md` also supplies instructions when no `--agent` is selected.
The read-only instructions are guidance, not an OS sandbox.

Agent Studio currently accepts GitHub repository URLs, not local directories.
This folder is a local fixture, not an already imported dashboard agent.
Publishing it for dashboard use is a separate step.
