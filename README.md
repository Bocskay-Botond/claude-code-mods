![claude-code-mods](assets/social-preview.png)

# 🧩 Claude Code Mods: Make Your Terminal Come Alive

Claude Code now has **mods**: plugins made of TypeScript function hooks that can draw UI right inside the terminal, react to everything Claude does, and change how it works. This repo contains four mods I use every day. There's a pixel critter that lives above your prompt, a control panel for model, effort and parallel agents, a project launcher box, and a live status bar. It also has everything you need to **build your own** in about 10 minutes.

![pixel-buddy walking, typing on its laptop and blowing bubbles above the Claude Code prompt](assets/pixel-buddy.gif)

[![Claude Code](https://img.shields.io/badge/Claude%20Code-2.1.294+-D97757?style=for-the-badge&logo=anthropic&logoColor=white)](https://claude.com/claude-code)
[![TypeScript](https://img.shields.io/badge/TypeScript-mods-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](docs/writing-your-own-mod.md)
[![License: MIT](https://img.shields.io/badge/License-MIT-2fd27a?style=for-the-badge)](LICENSE)

> ⚠️ **Mods are early access.** The function-hooks API can change between Claude Code releases. Built on Claude Code 2.1.294 and re-tested on **2.1.358** (see the [changelog](CHANGELOG.md)). pixel-buddy and project-box need 2.1.346 or newer for the side-by-side layout.

---

## ⚡ Quick Start (30 seconds)

Open Claude Code in a terminal and paste:

```
/plugin install pixel-buddy --marketplace Bocskay-Botond/claude-code-mods
```

Answer `y` to add the marketplace, press **Enter** for the user scope, and you're done. A little orange critter appears above your prompt. Start typing and watch it pull out a laptop. 🧡

Want the full setup? 👉 **[quick-start/](quick-start/README.md)**

---

## 🎮 What's Included

All four running together: the status bar, pixel-buddy, project-box and the Tristen's Tools menu.

![statusbar, pixel-buddy, project-box and tristens-tools running together in Claude Code](assets/full-setup.gif)

| Mod | What it does | Commands |
|---|---|---|
| 🐾 **[pixel-buddy](mods/pixel-buddy)** | A 12×4 pixel Claude critter above the prompt. It types on a tiny laptop while you type, patrols while Claude works, celebrates when a turn finishes, plays when you're idle (football with a goal, dancing, jump rope, butterflies, bubbles, reading a book), reacts to greetings, thanks, commits, pushes and tool-call combos, shows how much of your 5-hour budget is left, and falls asleep after 3 minutes. Now and then a shot misses and knocks project-box apart, and the box rebuilds itself. | `/buddy` `/pet` |
| 🛠️ **[tristens-tools](mods/tristens-tools)** | A tools menu and status line: **model & effort picker**, **Clean View** (hides tool noise and shows a simple checklist), **Prompt Upgrade**, **Agent Dock** (split each request across 1–100 helper agents and watch them live), and a **Roadtrip** racing minigame. | `/tools` `/dock` `/roadtrip` |
| 📁 **[project-box](mods/project-box)** | A folder-tree card beside the status bar listing your projects by category. Click a category, then a project, to see its note and path. pixel-buddy walks over and "types the `cd`" for you. On a narrow terminal it folds into one row of category buttons. | `/projects` |
| 📊 **[statusbar](mods/statusbar)** | A minimal one-line status bar: working/idle, tool count, last tool, last turn duration, turns. The simplest real mod in the repo, so read this one first. | — |
| 👋 **[hello-mod](examples/hello-mod)** | The tutorial example: a slash command, a toast and a band in about 35 lines. | `/hello` |

### What's new in 1.4

- **tristens-tools has the current models:** Opus 5.6, Sonnet 5.6 and Fable 5.2, with Opus 5.5 and Sonnet 5.5 still one click away.
- **Fix:** tristens-tools no longer switches your session to an older model version at startup, so `/model` works until you pick a model in the `/tools` panel.

### What's new in 1.3

- **Claude Code 2.1.346+:** pixel-buddy 1.3.0 and project-box 1.2.0 hook `AbovePromptList`, so they sit next to the status rows again after the band change. CI now validates and tests every mod. Per-mod READMEs and a [CHANGELOG](CHANGELOG.md) were added.

### What's new in 1.2

- **pixel-buddy shows your 5-hour budget:** past 75% a battery appears in the corner of its stage (`▰▰▱ 20%`), past 90% it turns red and blinks and the critter sweats. When the budget runs out the critter goes grey and slumps like a flat battery, with a countdown to the reset (`⧗1:23`). When the window resets it jumps up: "recharged!". Try it with `/buddy limit`.
- **Fix:** pixel-buddy no longer paints over project-box's left border. The box's published width now reaches the buddy, and the buddy assumes the widest card until it does.

### What's new in 1.1

- **Works on narrow terminals:** a half-screen window or a phone over SSH (Termius and similar). Every mod lays itself out for the width it gets.
- **pixel-buddy:** football with a goal (juggle, dribble, shoot, "GOAL!"), a fixed reading pose, cute reactions (greetings, thanks, commit/push, tool combos, sneezes, `/pet` counter, a nightcap after 23:00).
- **project-box:** stacks above the band on a narrow terminal, publishes its layout for neighbours, and falls apart and rebuilds when pixel-buddy's shot misses.
- **tristens-tools:** a real Prompt Upgrade (one cheap Haiku call turns your prompt into a working brief), a model switch that sticks, and a status line that shortens on narrow terminals.

Install any of them the same way:

```
/plugin install <mod-name> --marketplace Bocskay-Botond/claude-code-mods
```

---

## 📂 Repository Structure

```
claude-code-mods/
├── .claude-plugin/
│   └── marketplace.json      # makes this repo a plugin marketplace
├── mods/
│   ├── pixel-buddy/          # 🐾 the critter (each mod has its own README)
│   ├── tristens-tools/       # 🛠️ tools menu, Agent Dock, Roadtrip
│   ├── project-box/          # 📁 project launcher card
│   └── statusbar/            # 📊 one-line status bar
├── examples/
│   └── hello-mod/            # 👋 your first mod, fully commented
├── .github/workflows/ci.yml  # validate + test every mod
├── CHANGELOG.md
├── quick-start/              # ⚡ 5-minute setup
├── docs/
│   ├── installation.md       # every way to install & manage mods
│   ├── writing-your-own-mod.md
│   ├── api-cheatsheet.md     # events, $ nouns, UI elements
│   └── troubleshooting.md
├── mod-builder-prompt/       # 🤖 a prompt that makes Claude build mods for you
└── assets/                   # 🖼️ social preview + demo GIFs
```

Every mod is the same four small files:

```
my-mod/
├── .claude-plugin/plugin.json   # name, version, description
├── hooks/hooks.json             # { "modules": ["./register.tsx"] }
├── hooks/register.tsx           # the code
└── types/index.d.ts             # the state your mod keeps (optional)
```

---

## 🎯 What You'll Learn

- What a Claude Code **mod** is, and how it differs from skills, slash commands and classic shell hooks
- How the `on(event, hook)` / `next(e)` **middleware chain** works
- How to **draw UI** in the terminal: bands above the prompt, panes, buttons, even a pixel raster at 25 fps
- How to keep **state** with atoms and have the UI redraw automatically
- How to **change Claude's behaviour**: swap the model per request, add system-prompt sections, react to tool calls
- How to **test** a mod with `claude plugin test` and **ship** it as a GitHub marketplace

---

## 🚦 Prerequisites

- **Claude Code 2.1.294 or newer** in a terminal (`claude --version`)
- A Claude subscription or API key (whatever you already use with Claude Code)
- **Git** if you want to clone and hack on the mods
- Coffee ☕ (highly recommended)

No Node, no npm install, no build step. Claude Code compiles the TypeScript itself.

---

## 🔨 Build Your Own Mod

The fastest way is to ask Claude. Inside Claude Code:

```
Make me a mod that shows a 🍅 pomodoro timer above the prompt and plays a toast when it ends.
```

Claude Code has a built-in skill for this: it writes the mod, hot-reloads it into your session and tests it. For a better result, paste the prompt from **[mod-builder-prompt/](mod-builder-prompt/README.md)** first.

Prefer to do it by hand? **[docs/writing-your-own-mod.md](docs/writing-your-own-mod.md)** walks through [hello-mod](examples/hello-mod) line by line, and **[docs/api-cheatsheet.md](docs/api-cheatsheet.md)** has the events and elements you'll use most.

---

## 📁 Configure project-box

project-box shows a demo list until you give it yours. Copy the example and edit it:

```bash
# macOS / Linux
cp mods/project-box/project-box.example.json ~/.claude/project-box.json

# Windows (PowerShell)
Copy-Item mods\project-box\project-box.example.json $HOME\.claude\project-box.json
```

Restart Claude Code (or run `/reload-plugins`) and your projects show up. Colors can be any terminal color name (`magenta`, `cyan`, `green`, `yellow`, `blue`, `red`). Set `"live": true` for a green dot.

---

## 🐛 Troubleshooting

| Problem | Fix |
|---|---|
| Nothing appears after install | Run `/reload-plugins`, or restart Claude Code. Make sure you're in a **terminal**: `/plugin` isn't available in the desktop app's Code tab. |
| `Marketplace file not found` | Check the repo name: `Bocskay-Botond/claude-code-mods` |
| A mod silently does nothing | Start with `claude --debug`. A failing hook is skipped and logged with the reason. |
| Small window or phone (SSH) | Every mod adapts to the terminal width. Below about 70 columns project-box stacks above the status rows, pixel-buddy gets a row of its own, and the tristens-tools line shortens. |
| Two bands fight for space | pixel-buddy, project-box and tristens-tools are designed to stack. Turn things off with `/buddy`, `/projects`, or `/plugin` → disable. |

More: **[docs/troubleshooting.md](docs/troubleshooting.md)**

---

## 🤝 Contributing

Built a cool mod? PRs are welcome!

1. Fork the repo
2. Add your mod under `mods/<your-mod>/` (four files, see above)
3. Make sure `claude plugin validate mods/<your-mod>` and `claude plugin test mods/<your-mod>` pass
4. Add it to `.claude-plugin/marketplace.json` and to the table in this README
5. Open a PR with a screenshot or GIF 📸

---

## 📄 License

[MIT](LICENSE). Do whatever you want, just don't blame me if your critter falls asleep on the job. 😴

---

## 🙏 Acknowledgments

- **[Tristen O'Brien](https://www.youtube.com/@Tristen_OBrien)**, whose video **["Claude Code Just Dropped MODS. (Master it in 10 Minutes)"](https://www.youtube.com/watch?v=LDn7rQKIFro)** inspired `tristens-tools` (Clean View, Agent Dock, Roadtrip and the tools menu). Go watch it!
- The Claude Code team at [Anthropic](https://www.anthropic.com) for shipping mods
- [NetworkChuck's docker-mcp-tutorial](https://github.com/theNetworkChuck/docker-mcp-tutorial) for the repo-as-tutorial format

---

## ☕ Support

If this made your terminal a little more fun, **⭐ star the repo** and share it with someone who lives in Claude Code.

Now go build a mod. Your terminal has been boring for long enough. 🚀
