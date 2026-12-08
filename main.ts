import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One office joke, written to /output/entry.txt for the judge.
// The text is fixed: the program is deterministic by design.
const JOKE =
  "I've started booking fake meetings with myself just to get an hour alone, which is the saddest promotion I've ever given myself.";

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
