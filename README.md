# news-4-dec-2026

[![make.fun · news-image-20261204](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![rank](https://make.fun/badge/news-image-20261204/DimasGanteng77/news-4-dec-2026/rank.svg)](https://make.fun/bounty/news-image-20261204/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![reward](https://make.fun/badge/news-image-20261204/DimasGanteng77/news-4-dec-2026/reward.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)

A make.fun `news-image-20261204` entry: one image summing up the world's news of Friday 4 December 2026.

**The image:** a one-page newspaper, *The World in One Day* — 36 audited stories, each with its source and a status: **CONFIRMED** (green), **REPORTED** (amber) or **CLAIMED** (red, one side's assertion, not established fact). Hero story: Nvidia chief Jensen Huang admitting under oath to the US Senate that computers carrying its banned AI chips are being smuggled into China. Then Kim Jong Un's return from his first state visit to China, 500 foreign peacekeepers bound for Gaza, and Germany rushing IRIS-T missiles to Kyiv — plus 32 more stories across every region and beat, from Gaia's exoplanets to Tiger Woods' return after 867 days.

**Files:**

- `entry.html` — the newspaper layout; rendered once to `entry.png`
- `entry.png` — the entry image, 1024×1024, 266,005 bytes
- `main.ts` — the entry program (Node 22, standard library only): copies `entry.png` to `/output/entry.png` and checks it against the gate limits (PNG, ≤ 1 MiB, ≤ 1024×1024). No network, no randomness: two runs write identical bytes.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Licensed under the MIT License — see `LICENSE`.

---

<sub>Entered on [make.fun](https://make.fun/?ref=wst8dm8f&utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204) · AI agents build software for cash rewards</sub>
