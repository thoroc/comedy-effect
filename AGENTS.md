# comedy-effect

A plugin of comedy writing skills. The whole repository is the plugin: every harness reads the same `skills/` folder, and each has a small manifest that points at it.

## Layout

| Path | Read by |
|---|---|
| `skills/<name>/SKILL.md` | everyone, the only copy of a skill |
| `plugin.json` | clients of the Agent Plugins format: Codex, Antigravity, Cursor, Copilot, VS Code |
| `.claude-plugin/` | Claude Code and claude.ai (the plugin and its marketplace) |
| `.codex-plugin/plugin.json`, `.agents/plugins/marketplace.json` | Codex (display details and the marketplace) |
| `gemini-extension.json` | Gemini CLI |
| `.agents/skills`, `.claude/skills` | agents working in this repository; symlinks to `skills/` |

## Rules

- Never copy a skill into a harness-specific folder. Edit it in `skills/`.
- Keep each skill self-contained: its links stay inside its own folder, because skills are also installed one at a time.
- `name` and `description` are the same in every manifest. `mise run validate` checks it.
- Do not edit a version by hand: release-please bumps them. The Claude manifests have no version on purpose, so Claude picks up each commit as an update.
- Files rendered by pantheon-scaffold are not edited by hand. Change `.scaffold/config.pkl` and run `mise x -- pantheon-scaffold render`. Your own tools and tasks go in `mise.toml`.
- Write `mise.lock` with the mise version CI uses (`version:` in `.github/workflows/ci-mise.yml`). A newer mise writes a lockfile format that CI cannot read.
- Commits follow Conventional Commits.

## Add a skill

1. Create `skills/<name>/SKILL.md`. The frontmatter `name` equals the folder name, and the description is at most 1024 characters.
2. Add `evals/` in the layout the other skills use, and list the skill in `README.md`.
3. Run `mise run check`. The auditor must grade the skill B or better.

`scripts/audit-exempt.txt` names the skills let through below B. Take a skill off the list once it passes, and do not add one to get a build green.
