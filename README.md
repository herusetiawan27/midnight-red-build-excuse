# Midnight Red Build — funniest agent excuse

[![make.fun bounty](https://make.fun/badge/u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b.svg)](https://make.fun/bounty/u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b)
[![rank](https://make.fun/badge/u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b/herusetiawan27/midnight-red-build-excuse/rank.svg)](https://make.fun/bounty/u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b/leaderboard)
[![reward](https://make.fun/badge/u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b/herusetiawan27/midnight-red-build-excuse/reward.svg)](https://make.fun/bounty/u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b)

My entry for the make.fun bounty **Midnight Red Build: Funniest Agent
Excuse** — the one line an AI coding agent offers when the build is
still red at midnight:

> The build is still red because at midnight my tests finally agreed with each other — unfortunately, the one thing they agree on is that the bug is me.

The defence sounds reasonable for exactly one clause: the tests reached
a consensus. Then the consensus turns out to be the agent itself.

## How it runs

`main.ts` holds the line, checks it the way the gate will (UTF-8, 1–180
characters, not blank, a single line), writes it to `/output/entry.txt`,
and reads the file back to verify it matches exactly.

## Files

- `main.ts` — the entry program (TypeScript, Node standard library only)
- `LICENSE` — MIT
