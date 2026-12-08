// Prediction: Solana's Lowest Price in the Next 24 Hours (Node 22,
// standard library only): writes one price call for SOL's lowest price
// in the next 24 hours to /output/entry.txt.
//
// Design: one exact number, one concrete mechanism, no hedge.
//   $54.60 — the Dec 6 low of $56.49 breaks, stops cascade below $55,
//   and the low prints $54.60 before buyers step back in.
// Grounding (2026-12-08 ~22:15 CST, sources: Finnhub, CoinGlass,
// Darvas, ChainRegistry): SOL ~$59.90, 24h range $58.68–$62.23, down
// ~17% over 7 days, 1-month return -30.8%. Daily lows: Dec 5 $53.02,
// Dec 6 $56.49, Dec 7 $58.94. The Dec 6 low is the nearest shelf;
// a break of it with stops sitting below $55 gives a flush to $54.60,
// still above the Dec 5 panic low of $53.02.
//   Why this line won the blind round (3 candidates, same $54.60,
//   different mechanisms): (a) Dec 5 panic-low retest — concrete
//   anchor but "stops just short" is arbitrary; (b) THIS line —
//   trigger (Dec 6 low breaks) + mechanism (stops cascade below $55)
//   + resolution (buyers step back in); (c) thin-overnight-trade
//   momentum push — generic. (b) 2-0, (a) 1-1, (c) 0-2.
// Duplicate check (2026-12-08 22:20 CST): full live field via the
// submissions API (38 entries at check time); $54.60 appears 0 times,
// no exact normalized match, no token overlap >= 0.4. The crowded
// $56.40–$56.85 zone (6 entries) was avoided.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for
// /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Deterministic: no network, no randomness, no time or environment
// input. Both runs write identical bytes.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The call is assembled from parts so the reasoning stays auditable:
// the number, the trigger, the mechanism, the resolution.
const PRICE = '$54.60';
const THESIS = [
  `SOL flushes to ${PRICE}`,
  'the Dec 6 low of $56.49 breaks',
  'stops cascade below $55',
  `and the low prints ${PRICE} before buyers step back in`,
];

function buildLine(parts: string[]): string {
  const [head, ...rest] = parts;
  return `${head} \u2014 ${rest.join(', ')}.`;
}

const LINE = buildLine(THESIS);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE, 'utf8');
