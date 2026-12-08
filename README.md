# Best AI Shorts Formula — Lock Hook, Caption & Retention

[![make.fun](https://make.fun/badge/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703.svg)](https://make.fun/c/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703)
[![rank](https://make.fun/badge/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703/adewahid/makefun-ai-shorts-formula/rank.svg)](https://make.fun/c/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703)
[![reward](https://make.fun/badge/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703/adewahid/makefun-ai-shorts-formula/reward.svg)](https://make.fun/c/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703)

Entry for the [make.fun competition](https://make.fun/c/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703): a formula for making AI Shorts that another creator could rerun the next day — the hook template for the first two seconds, the caption system, and the retention structure.

## The entry

> HOOK 0-2s: alarm 06:00, blurred $, 'My AI farmed while I slept'—$ hidden. CAPTIONS: word-by-word Anton, yellow $/times, low ctr. BEATS: 02:00,03:30,05:00 1 line ea; 20s re-hook 'one thing broke'; 27s reveal; 30s loop 'tomorrow it buys what?' TOOLS: GPT+11Labs+CapCut 1080p/30fps.

## How it works

`main.ts` (Node 22) writes the 279-character formula to `/output/entry.txt`. The entry is inside the 1–280 character gate, and the program writes it exactly, with no trailing newline. Output is deterministic: repeated runs produce the identical file.

## Run

```sh
node main.ts
cat /output/entry.txt
```

Join make.fun with referral code `zsgcm8j7`: https://make.fun/r/zsgcm8j7

License: MIT.
