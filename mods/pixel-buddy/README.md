# pixel-buddy

A 12x4 pixel Claude critter above the prompt. It types on a laptop while you type, patrols while Claude works, celebrates finished turns, plays when you are idle and sleeps after 3 minutes. Past 75% of your 5-hour budget a battery appears in its corner.

```
/plugin install pixel-buddy --marketplace Bocskay-Botond/claude-code-mods
```

| Command | What it does |
|---|---|
| `/buddy` | show or hide the critter (`/buddy limit` previews the budget battery) |
| `/pet` | pet the critter |

Works next to project-box: the critter walks to the card and "types" in it. Hooks `ui.render` on `AbovePromptList` (Claude Code 2.1.346+). Preview: [assets/pixel-buddy.gif](../../assets/pixel-buddy.gif).
