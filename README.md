# glass-themes

Six glass themes for the Claude desktop and mobile apps, inspired by the
Antigravity Custom Theme Engine presets. Each preset sets a full color palette,
a slow animated vector backdrop with frosted glass panels, and restyled
message bubbles.

| `/glass` name | Preset | Mode |
| --- | --- | --- |
| `aurora` | Moonlit Aurora Shore (default) | dark |
| `matrix` | Matrix Digital Rain | dark |
| `obsidian` | Midnight Obsidian | dark |
| `neon` | Cyber Neon Pulse | dark |
| `ember` | Ember Crimson | dark |
| `matcha` | Kyoto Matcha Light | light |

Usage: `/glass` lists the presets, `/glass <name>` switches, `/glass next`
cycles, `/glass off` returns to the app's own look. The choice is remembered
across sessions.

## Install

At the prompt of a Claude Code terminal session:

```
/plugin install glass-themes --marketplace quangdao1234/glass-themes
```

Answer `y` to add the marketplace, then pick a scope (user is first).

From a shell:

```
claude plugin install glass-themes --marketplace quangdao1234/glass-themes
```

In the desktop app, where `/plugin` does not run: click + next to the prompt box, then Plugins, Add marketplace with `quangdao1234/glass-themes`, then Add plugin.

This repository is private: it installs only for people invited to it on GitHub whose machine already holds a git credential for github.com (an SSH key, or `gh auth login` then `gh auth setup-git`).
