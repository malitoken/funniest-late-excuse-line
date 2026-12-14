// The funniest excuse for being late, entry writer.
// Why this line works: it is delivered completely deadpan, as if a
// goose mugging were a routine transit delay. The details do the
// comedy — one shoe, a park, and a negotiation settled for exactly
// half a granola bar, which implies the goose drove a hard bargain
// and the speaker kept the other half for the walk. No winking, no
// explanation; the absurdity is treated as paperwork.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuseLine =
  "Sorry I'm late — a goose took my shoe at the park and I had to negotiate its return with half a granola bar.";
const excuseLimit = 200;

// The gate counts characters, so spread into code points before measuring.
const excuseCount = [...excuseLine].length;
if (excuseCount < 1 || excuseCount > excuseLimit) {
  throw new Error(
    `excuse line has ${excuseCount} code points, outside 1..${excuseLimit}`,
  );
}
if (excuseLine.includes("\n") || excuseLine.includes("\r")) {
  throw new Error("excuse line must stay on one line; the goose allows no sequel");
}
if (excuseLine.trim() === "") {
  throw new Error("excuse line is whitespace-only; even the goose said more");
}

const excuseOutDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(excuseOutDir, { recursive: true });
const excuseEntryPath = join(excuseOutDir, "entry.txt");
writeFileSync(excuseEntryPath, excuseLine, "utf8");
chmodSync(excuseEntryPath, 0o644);
console.log(`${excuseLine} (${excuseCount}/${excuseLimit} characters)`);
