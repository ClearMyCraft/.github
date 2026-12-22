# Clear My Craft organization files

Public profile, community files and shared standards of [Clear My Craft](https://github.com/ClearMyCraft). GitHub shows the community files in every repository that has no version of its own, so a change here reaches all of them.

## What is what

- `SAFETY.md`: the safety standard of all apps. The app repositories link to it. Change it only together with the code that has to follow.
- `profile/README.md`: the page at github.com/ClearMyCraft.
- `CONTRIBUTING.md`, `SECURITY.md`, `SUPPORT.md`, `CODE_OF_CONDUCT.md`, `.github/`: defaults for every repository.
- `assets/brand/`: copies of the logos. The masters are in [ClearMyCraftCom](https://github.com/ClearMyCraft/ClearMyCraftCom); replace both together.
- `scripts/banners.mjs`: draws `assets/banners/` and the README banner of every app. Change the script, not the images.

## One way of working in every repository

- `CLAUDE.md` is the guide, `AGENTS.md` points to it, and rules for one kind of work live in `.claude/rules/` with `paths:` at the top, so they load only when needed.
- Guides hold what the code cannot tell: commands, where decisions belong, and rules with their reason. Leave out what a reader sees in a minute.
- When a rule changes, fix the guide in the same pull request.

## Writing

- The organization is "Clear My Craft". Apps are one word: ClearMyMac, ClearMyWindows, ClearMyiPhone, ClearMyAndroid, ClearMyLinux, ClearMyAndroidTV.
- Plain words and short sentences. Claim only what the newest release does.
- No version numbers here; link to the releases.
- Links in `profile/README.md` must be absolute, because GitHub shows that file on another page.
