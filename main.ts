import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I saw you sprinting up, coffee lid flapping like a white flag, so I kept rolling — somebody had to teach you the 7:42 doesn't negotiate, and your stop sign's been giving me attitude all winter.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
