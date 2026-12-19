# project-box

A folder-tree card beside the status bar. Click a category, then a project, to see its note and path. On a narrow terminal it folds into one row of category buttons.

```
/plugin install project-box --marketplace Bocskay-Botond/claude-code-mods
```

| Command | What it does |
|---|---|
| `/projects` | show or hide the card |

Your projects come from `~/.claude/project-box.json` (copy [project-box.example.json](project-box.example.json)); without it a demo list is shown. Hooks `ui.render` on `AbovePromptList` (Claude Code 2.1.346+).
