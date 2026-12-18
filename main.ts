import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Entry for make.fun umbrella bounty.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const entry = "I didn't vanish, I eloped with the wind: you only ever held me when you were wet, never once asked how I felt about storms.";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
