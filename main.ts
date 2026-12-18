import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Concentrate formula, 174 chars: weighed ratio, micron grind cue,
// cold sealed steep, double paper strain, measured dilution and ice.
const formula =
  "100g coarse 900um coffee + 500g 4C water (1:5) + 0.5g salt; stir 10s till wet, seal fridge 16h. Paper-strain twice, never squeeze bitter fines. Serve 1:1, 100g+100g, 80g ice.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), formula, "utf8");
