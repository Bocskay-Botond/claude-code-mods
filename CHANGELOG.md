# Changelog

Versions are per mod (`plugin.json`); the repo release number follows the mods.

## 1.4 - 2026-12

- **tristens-tools 1.2.0:** the model picker lists Opus 5.6, Sonnet 5.6 and Fable 5.2. Opus 5.5 and Sonnet 5.5 stay available as separate choices.
- Fix: tristens-tools no longer forces a model at session start. A session on a newer model was silently switched to the version in the mod's own list, and `/model` had no effect. Once you pick a model in the panel, that choice still wins for the rest of the session.
- Fix: with **Helper agents → Same model**, subagents keep the model they were started with instead of taking the one picked in the panel.
- All mods re-tested on Claude Code 2.1.358.

## 1.3 - 2026-12

- **pixel-buddy 1.3.0, project-box 1.2.0:** work with Claude Code 2.1.346+. Since that release every plugin's `AbovePrompt` is drawn as its own stacked row, so a mod can no longer see (or sit next to) the other mods' rows. Both mods now hook `AbovePromptList`, which wraps the whole band, so the critter and the project card sit next to the status rows again. Tests updated to mount `AbovePromptList`.
- Added GitHub Actions CI (JSON check, marketplace completeness, `claude plugin validate` + `claude plugin test` for every mod).
- README: tested-on version, per-mod docs, changelog link.

## 1.2

- pixel-buddy shows the 5-hour budget (battery, red blink, grey "flat battery" with reset countdown, "recharged!").
- Fix: pixel-buddy no longer paints over project-box's left border.

## 1.1

- Narrow terminal layouts for every mod; football, reading pose and cute reactions in pixel-buddy; project-box stacking and rebuild animation; real Prompt Upgrade in tristens-tools.

## 1.0

- Initial release: pixel-buddy, tristens-tools, project-box, statusbar, hello-mod, docs, quick-start, mod-builder prompt.
