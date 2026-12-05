// Indonesia in One Line — a single line, at most 280 characters,
// promoting Indonesia to the world through its beaches, mountains,
// food, culture and people. The line below is the whole entry;
// the program writes it to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Indonesia: where your morning is a volcano sunrise, your lunch is rendang, your afternoon is a reef full of manta rays, and your only regret is booking a return flight.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
chmodSync(outPath, 0o644);
