# Changelog

Versions are per mod (`plugin.json`); the repo release number follows the mods.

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
