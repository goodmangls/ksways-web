# CLAUDE.md — ksways-web

The shared rules live in `AGENTS.md`. Claude Code loads them through this import:

@AGENTS.md

## Claude Code only

Do not repeat `AGENTS.md` content here. Add only what applies to Claude Code sessions on this machine.

- Run npm through `mise exec node@24 -- npm ...`. The system npm 10 fails with an `edgesOut` error.
- Claude Code settings export `NODE_ENV`, which breaks `next build`. Build with `env -u NODE_ENV mise exec node@24 -- npm run build`.
- Run `/verify` right before each commit.
- Read the Codex PR review (right pane) before merging. Never merge without the user asking.
- Web browsing goes through gstack `/browse`. Its headless `$B` browser is the fallback for local screenshots.
