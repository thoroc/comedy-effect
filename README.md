# comedy-effect

Comedy and satire writing skills for AI agents. One set of skills, packaged as a plugin for Claude, Codex, Gemini CLI, Antigravity and anything that reads the open [Agent Plugins](https://agent-plugins.org) or Agent Skills formats.

Every skill writes new material in the manner of a tradition. None of them reproduces existing scripts.

## Skills

| Skill | Writes |
|---|---|
| [bird-fortune-political-satire](skills/bird-fortune-political-satire/SKILL.md) | Pompous establishment two-handers |
| [brooker-esque-media-satire](skills/brooker-esque-media-satire/SKILL.md) | Misanthropic columns and bleak near-future stories about media and technology |
| [clarke-dawe-esque](skills/clarke-dawe-esque/SKILL.md) | Deadpan mock interviews |
| [cunk-esque-mockumentary](skills/cunk-esque-mockumentary/SKILL.md) | Documentary segments by a presenter who understands nothing |
| [gervais-esque-cringe-satire](skills/gervais-esque-cringe-satire/SKILL.md) | Cringe scenes and blunt stand-up |
| [monty-python-esque](skills/monty-python-esque/SKILL.md) | Surreal sketches run on bureaucratic logic |
| [pryor-esque-confessional-standup](skills/pryor-esque-confessional-standup/SKILL.md) | Confessional stand-up from a painful true story |
| [rock-esque-observational-standup](skills/rock-esque-observational-standup/SKILL.md) | High-energy stand-up built on one bold claim |
| [trainspotting-esque-rant](skills/trainspotting-esque-rant/SKILL.md) | Self-loathing, sweary Scottish rants |
| [comedy-style-skill-generator](skills/comedy-style-skill-generator/SKILL.md) | A new skill for a comic style that is not here yet |

## Install on your machine

### Claude Code

```sh
claude plugin marketplace add thoroc/comedy-effect
claude plugin install comedy-effect@comedy-effect
```

### Codex

```sh
codex plugin marketplace add thoroc/comedy-effect
codex plugin add comedy-effect@comedy-effect
```

### Gemini CLI

```sh
gemini extensions install https://github.com/thoroc/comedy-effect
```

### Antigravity CLI

```sh
agy plugin install https://github.com/thoroc/comedy-effect
```

### OpenCode, Cursor, Copilot and the rest

```sh
npx skills add thoroc/comedy-effect
```

This copies the skills into the current project for the agents you pick. Add `--global` for every project, or `--skill monty-python-esque` for one skill.

## Use on the web

| Where | How |
|---|---|
| Claude (claude.ai) | Customize > Plugins, add a marketplace from a repository, enter `thoroc/comedy-effect`, then install the plugin |
| ChatGPT | Plugins > Skills, upload `<skill>.zip`. Only some plans have it |
| Gemini | Customize > Skills, upload `<skill>-gemini.zip`, one skill at a time |
| Cloud coding agents (Claude Code on the web, Codex cloud) | Run `npx skills add thoroc/comedy-effect` in the repository the agent works on, and commit the result |

The zips are attached to each [release](https://github.com/thoroc/comedy-effect/releases). To build them from a checkout, run `mise run pack`.

On a Claude Team or Enterprise plan, an owner may have to allow the marketplace first.

## Develop

Install [mise](https://mise.jdx.dev/getting-started.html), then:

```sh
mise trust
mise install
mise run check
```

How the repository is laid out, and how to add a skill, is in [AGENTS.md](AGENTS.md).

## Credits

All the skills except `trainspotting-esque-rant` were moved here from [pantheon-org/tekhne](https://github.com/pantheon-org/tekhne/tree/c8416e9cfaedbfdee50f0a8575d0a27fac3fd47c/skills/comedy). The repository's tooling is rendered by [pantheon-scaffold](https://github.com/pantheon-org/pantheon-scaffold).

Licence: MIT.
