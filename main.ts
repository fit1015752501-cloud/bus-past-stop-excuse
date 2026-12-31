// The bus explains itself, in one sentence, to the rider it just passed.
// Output contract: write that sentence to entry.txt in the output directory
// ($MAKEFUN_OUTPUT_DIR when the grader sets it, otherwise /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse = [
  "I saw you sprinting up, coffee lid flapping like a white flag,",
  "so I kept rolling — somebody had to teach you the 7:42 doesn't negotiate,",
  "and your stop sign's been giving me attitude all winter.",
].join(" ");

function outputDirectory(): string {
  const fromGrader = process.env.MAKEFUN_OUTPUT_DIR;
  return fromGrader && fromGrader.length > 0 ? fromGrader : "/output";
}

const directory = outputDirectory();
mkdirSync(directory, { recursive: true });
writeFileSync(join(directory, "entry.txt"), excuse + "\n", "utf8");
