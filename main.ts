import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-sentence product review of being an adult, written for this entry.
// 19 words, 107 characters, single line, no links, no trailing newline,
// so the file stays strictly one line under the gate (1-160 chars).
const SENTENCE =
  "One star: adulthood bills you monthly for things you already own, then sends the receipt on a Sunday night.";

function main(): void {
  try {
    const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
    mkdirSync(outDir, { recursive: true });
    writeFileSync(join(outDir, "entry.txt"), SENTENCE, "utf8");
  } catch {
    try {
      const fallback = "./output";
      mkdirSync(fallback, { recursive: true });
      writeFileSync(join(fallback, "entry.txt"), SENTENCE, "utf8");
    } catch {
      // Nothing else to try; still exit 0 per the program/v1 contract.
    }
  }
}

main();
