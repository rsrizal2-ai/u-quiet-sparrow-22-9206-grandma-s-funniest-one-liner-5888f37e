import { mkdirSync, writeFileSync } from "node:fs";

// Fresh angle away from the saturated bingo/soup/casserole/caps-lock/pie
// entries: a sweet opening, a specific daily visitor, then Grandma's
// gentle guilt-trip punchline as the final beat. One read, 116/120 chars.
const entry =
  "Sweetie, the neighbor's cat comes by every morning, so I named him after you—now at least one of you still shows up.";

if (
  entry.length < 1 ||
  entry.length > 120 ||
  entry.trim().length === 0 ||
  /[\r\n]/.test(entry)
) {
  throw new Error("entry must be one line of 1-120 characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry, "utf8");
