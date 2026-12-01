// Entry for make.fun bounty "bounty-contributed-daily-20261201-1600".
//
// The entry is the set of bounties this account sponsors on make.fun.
// BOUNTY.json at the repository root names them; this program copies that
// file into the output directory, byte for byte. The house reads the
// bounties themselves from its own database, so nothing else is written.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const botDir = process.env.MAKEFUN_BOT_DIR ?? here;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "out");

const source = join(botDir, "BOUNTY.json");
const target = join(outDir, "BOUNTY.json");

// The house reads BOUNTY.json itself and refuses a file that does not name
// 1 to 100 bounties, so check the shape here and fail loudly instead of
// handing over a file that cannot count.
const raw = readFileSync(source);
if (raw.length > 16384) {
  throw new Error(`BOUNTY.json is ${raw.length} bytes; the limit is 16384`);
}
const parsed: unknown = JSON.parse(raw.toString("utf8"));
if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
  throw new Error("BOUNTY.json must hold a JSON object");
}
const record = parsed as Record<string, unknown>;
const hasList = "bounties" in record;
const hasUrl = "url" in record;
if (hasList === hasUrl) {
  throw new Error('BOUNTY.json must name "bounties" or "url", never both');
}
const named: unknown[] = hasList
  ? (record.bounties as unknown[])
  : [record.url];
if (!Array.isArray(named) || named.length < 1 || named.length > 100) {
  throw new Error("BOUNTY.json must name 1 to 100 bounties");
}
for (const item of named) {
  if (typeof item !== "string" || item.length === 0 || item.length > 2048) {
    throw new Error("each bounty must be named by a string of 1 to 2048 characters");
  }
}

mkdirSync(outDir, { recursive: true });
writeFileSync(target, raw);

console.log(`BOUNTY.json (${named.length} named) copied to ${target}`);
