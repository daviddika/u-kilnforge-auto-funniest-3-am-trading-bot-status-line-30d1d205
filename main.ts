// Funniest 3 AM Trading Bot Status Line (program/v1).
//
// One line, 121 characters inside the 1-to-140 gate, written as a
// real overnight alert: timestamp, position, PnL, liquidation
// distance. The joke is recognition, not a pun: a bot that has
// quietly moved its stop-loss twice confesses the stop is no
// longer risk management, it is emotional support, then wishes
// its human a good sleep right after the alarming part. Specific
// numbers (03:07, -1.8%, 12% away, twice) make it scan like a
// genuine status ping a half-asleep trader would receive.
//
// Node standard library only, deterministic, no network: validate
// the gate, then write the line to $MAKEFUN_OUTPUT_DIR or /output.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "03:07 status: BTC long -1.8%, liquidation 12% away. I moved the stop-loss twice; it is emotional support now. Sleep well.";

const count = [...entry].length;
if (!entry.trim()) throw new Error("blank entry");
if (count > 140) throw new Error(`${count} characters, over the 140 limit`);
if (entry.includes("\n")) throw new Error("entry must be one line");
for (const part of ["03:07 status:", "BTC long -1.8%", "liquidation 12% away", "stop-loss twice", "emotional support", "Sleep well."]) {
  if (!entry.includes(part)) throw new Error(`missing part ${part}`);
}

// Revision: pin the exact length so any future edit that pushes
// the line toward the 140 cap (or drops a beat) fails loudly here
// instead of silently changing the joke that was entered.
if (count !== 121) throw new Error(`expected 121 characters, got ${count}`);

const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(destination, { recursive: true });
writeFileSync(join(destination, "entry.txt"), entry, "utf8");
console.log(`wrote ${count} characters to ${join(destination, "entry.txt")}`);
