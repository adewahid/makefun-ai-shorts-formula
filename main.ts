import { mkdirSync, writeFileSync } from "node:fs";

// Best AI Shorts Formula — Lock Hook, Caption & Retention
// Writes the 279-character formula to /output/entry.txt (gate: 1-280 chars).
const ENTRY =
  "HOOK 0-2s: alarm 06:00, blurred $, 'My AI farmed while I slept'—$ hidden. " +
  "CAPTIONS: word-by-word Anton, yellow $/times, low ctr. " +
  "BEATS: 02:00,03:30,05:00 1 line ea; 20s re-hook 'one thing broke'; " +
  "27s reveal; 30s loop 'tomorrow it buys what?' " +
  "TOOLS: GPT+11Labs+CapCut 1080p/30fps.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
