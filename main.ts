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
// Revised after the first local run (108/200): the deadpan wording is
// final, so tighten the writer around it. The joke depends on the
// apology opening the line and the granola-bar settlement closing it;
// guard that shape, and reject invisible leading/trailing whitespace
// or tabs/double spaces that would look like sloppy typing rather
// than a straight-faced report of a goose-related transit incident.
if (excuseLine !== excuseLine.trim()) {
  throw new Error("excuse line must not start or end with whitespace");
}
if (excuseLine.includes("\t") || excuseLine.includes("  ")) {
  throw new Error("excuse line must use single spaces, no tabs");
}
if (!excuseLine.startsWith("Sorry I'm late") || !excuseLine.endsWith(".")) {
  throw new Error("excuse line must open with the apology and end cleanly");
}

const excuseOutDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(excuseOutDir, { recursive: true });
const excuseEntryPath = join(excuseOutDir, "entry.txt");
writeFileSync(excuseEntryPath, excuseLine, "utf8");
chmodSync(excuseEntryPath, 0o644);
console.log(`${excuseLine} (${excuseCount}/${excuseLimit} characters)`);
