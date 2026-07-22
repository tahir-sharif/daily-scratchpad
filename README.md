# Daily Scratchpad 🧽

A tiny, zero-setup **digital whiteboard for your working memory** — a place to dump today's noise (tasks, pings, stray thoughts, blockers) so your brain doesn't have to hold it. Wipe it clean at the end of the day and start fresh tomorrow.

No login. No backend. No tracking. Everything stays in your browser's local storage, by design — until you hit wipe.

## Why

Constant context-switching between deep work and interrupts (Slack, tickets, status updates) is mentally exhausting even when each individual task is small. This tool is a lightweight external scratchpad: a place to park things temporarily so you can return your attention to the one thing that matters right now.

## Features

- **Right now** — the single task you're actively doing
- **Queue** — pings/replies you owe but haven't handled yet
- **Parking lot** — random thoughts or worries — dump them here and let them go
- **Blocked on** — things you're waiting on from someone else
- **Links** — urls worth keeping around for the day
- **Wipe board** button — clears everything with a confirmation, so nothing carries into tomorrow

## Usage

Just open `index.html` in any browser. That's it — no build step, no dependencies, no install.

```bash
git clone https://github.com/YOUR_USERNAME/daily-scratchpad.git
cd daily-scratchpad
open index.html   # or just double-click it
```

Or use it live via GitHub Pages once hosted (see below).

## Hosting it for free (GitHub Pages)

1. Push this repo to GitHub
2. Go to **Settings → Pages**
3. Set source to the `main` branch, root folder
4. Your scratchpad is live at `https://YOUR_USERNAME.github.io/daily-scratchpad/`

## Contributing

PRs welcome — ideas: keyboard shortcuts, dark mode, exportable daily log (optional, off by default to keep the "wipe daily" philosophy intact), mobile polish.

## Philosophy

This is intentionally *not* a task manager or a note-taking app. It has no memory beyond a single day on purpose — the whole point is a clean slate, not another system to maintain.

## License

MIT — see [LICENSE](./LICENSE)
