// The GPS Has No Idea Where You Are — make.fun one-liner entry.
// Writes a single joke line, spoken by a GPS unit to a driver who is
// completely lost, to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "I have found a shortcut. It is twelve minutes longer than your current route, but it is a shortcut, and I am very proud of it.";

// Guard: the gate accepts exactly one line of 1-200 characters, so fail
// loudly instead of writing an entry the scorer would refuse.
if (JOKE.split("\n").length !== 1 || JOKE.trim().length === 0 || JOKE.length > 200) {
  throw new Error("entry must be exactly one line of 1-200 characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), JOKE + "\n", "utf8");
