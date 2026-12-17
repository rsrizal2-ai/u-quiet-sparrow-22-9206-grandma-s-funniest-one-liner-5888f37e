import { mkdirSync, writeFileSync } from "node:fs";

// Avoids saturated soup/bingo/casserole/cat angles: grandma as family-chat admin, gentle mischief, warm pie punchline, one read, under 120.
const entry = "I removed your uncle from the family chat for the chain letter. Sunday lunch is on—he can earn his way back with pie.";

if (entry.length < 1 || entry.length > 120 || entry.trim().length === 0) {
  throw new Error("entry must be 1-120 characters and not only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry, "utf8");
