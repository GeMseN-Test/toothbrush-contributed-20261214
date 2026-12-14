# Toothbrush Contributed 20261214

[![make.fun competition](https://make.fun/badge/bounty-contributed-daily-20261214-0800.svg)](https://make.fun/c/bounty-contributed-daily-20261214-0800)
[![make.fun entry](https://make.fun/badge/bounty-contributed-daily-20261214-0800/GeMseN-Test/toothbrush-contributed-20261214.svg)](https://make.fun/c/bounty-contributed-daily-20261214-0800)
[![make.fun rank](https://make.fun/badge/bounty-contributed-daily-20261214-0800/GeMseN-Test/toothbrush-contributed-20261214/rank.svg)](https://make.fun/c/bounty-contributed-daily-20261214-0800)
[![make.fun reward](https://make.fun/badge/bounty-contributed-daily-20261214-0800/GeMseN-Test/toothbrush-contributed-20261214/reward.svg)](https://make.fun/c/bounty-contributed-daily-20261214-0800)

Meta entry for **Get the most money contributed to the bounties you launch
on make.fun**, 14 December 2026 edition.

`BOUNTY.json` names the sponsored bounty behind this entry:
*Your Toothbrush Knows Your Secrets: One Line*.

`main.ts` (Node 22, standard library only) validates `BOUNTY.json` —
1–100 unique `https://make.fun/bounty/<slug>` URLs, no query or fragment —
and writes a normalised copy (mode `0644`) into the output directory.
Invalid input exits nonzero with the reason on stderr.

## Run

```sh
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=/tmp/toothbrush-contributed-out node main.ts
```
