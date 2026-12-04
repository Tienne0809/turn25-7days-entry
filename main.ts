import { mkdirSync, writeFileSync } from "node:fs";

// One-line plan: spend the $25 on car-wash supplies, sell washes door to
// door at $15 each, 10 cars in 7 days grosses $150, with a price-cut +
// Nextdoor fallback if day 1 finds no takers.
const ENTRY =
  "Day 1: spend $25 on car-wash soap, sponges and a bucket, wash cars door-to-door at $15 each — 10 cars by day 7 grosses $150; no takers day 1, drop to a $10 first wash and post on Nextdoor.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
