import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

// Resolve this module's own location so the program behaves the same
// regardless of the working directory it is launched from.
const moduleDir = path.dirname(fileURLToPath(import.meta.url));
void moduleDir;

const entry =
  "Your honour, I held his head for 8 hours without a break. The alarm rang 4 times; he chose me every time. I am not the delay — I am the evidence.";

// Validation: the entry must be a single non-empty line within the limit.
if (entry.trim().length === 0) {
  throw new Error("Entry text must not be empty.");
}
if (entry.length > 160) {
  throw new Error(`Entry text exceeds 160 characters (got ${entry.length}).`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(path.join(outputDir, "entry.txt"), entry, { encoding: "utf8" });
