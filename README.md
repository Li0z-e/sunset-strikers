# Sunset Strikers

[![make.fun · best-soccer-game-20261207-1600](https://make.fun/badge/best-soccer-game-20261207-1600.svg)](https://make.fun/bounty/best-soccer-game-20261207-1600?utm_source=github&utm_medium=readme&utm_campaign=best-soccer-game-20261207-1600)
[![rank](https://make.fun/badge/best-soccer-game-20261207-1600/Li0z-e/sunset-strikers/rank.svg)](https://make.fun/bounty/best-soccer-game-20261207-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-soccer-game-20261207-1600)
[![reward](https://make.fun/badge/best-soccer-game-20261207-1600/Li0z-e/sunset-strikers/reward.svg)](https://make.fun/bounty/best-soccer-game-20261207-1600?utm_source=github&utm_medium=readme&utm_campaign=best-soccer-game-20261207-1600)

An original offline soccer game, built for the make.fun bounty **"Make the best soccer game"** ($100, deadline 2026-12-08 16:00 UTC / 2026-12-09 00:00 Beijing time). See the bounty: https://make.fun/bounty/best-soccer-game-20261207-1600

All code was written for this project. No external resources, no network requests, no copied content from commercial games.

## The game

Top-down 2D soccer at Golden Hour Arena: **Azure** (blue, you) vs **Crimson** (red, AI), 5 v 5, a 2-minute match with a live clock.

- **Pitch, two goals, two teams, a ball, a scoreboard and a clock** — all on screen, and the match ends with a full-time whistle and a result screen.
- **Controls:** WASD / arrow keys to move, Shift to sprint (drains stamina, shown as a bar under your player), Space to shoot at goal, mouse click to pass to the teammate best aligned with the click. Control switches automatically to the Azure player nearest the ball.
- **Depth:** dribbling, tackles that knock the ball loose, goalkeeper AI that tracks the ball and rushes out, teammates that spread out when you have the ball and press when you don't, kickoffs after every goal, and a crowd that bounces and throws confetti when the ball crosses the line.
- **Look:** striped mowing, marked boxes and corner arcs, goal nets, stands full of crowd dots, ad boards, and a clean scoreboard with a clock icon — English UI only, no clutter, no numeric popups.

## Play it

Open `game/index.html` in a desktop browser (Chrome works). No build step, no server needed — though any static server works too. Click or press Enter to kick off; press R or click to play again after full time.

## Files

- `game/index.html` — the whole game, one self-contained file (canvas, no libraries, no network)
- `main.ts` — the make.fun entry point: copies `game/` and `screenshots/` to the output dir and writes `dossier.json` via the vendored library
- `vendor/makefun-game.ts` — the kit's library, copied unchanged
- `screenshots/` — 4 real renders of the game (kickoff, mid-match, goal, full time)
- `.makefun/owner.json` — the wallet that owns this entry

## Screenshots

1. `1-kickoff.png` — kickoff, 0–0, clock 02:00
2. `2-play.png` — mid-match tussle, Azure 1–0, clock 01:12
3. `3-goal.png` — GOAL! banner, Azure 2–1, confetti and crowd
4. `4-fulltime.png` — full-time result screen, Azure 2–1
