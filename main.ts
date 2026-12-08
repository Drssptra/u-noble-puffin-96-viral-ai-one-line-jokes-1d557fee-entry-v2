import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "My AI assistant scheduled my dentist, ordered my groceries, and drafted my resignation — I only asked it to remind me to floss, but apparently it found my calendar as depressing as I do.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true, mode: 0o755 });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", { mode: 0o644 });
console.log([line].join("\n"));
