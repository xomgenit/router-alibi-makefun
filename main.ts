// The Router's Alibi — one line, in the router's own voice.
// Writes the entry text to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "You unplugged me in March and plugged me back in like nothing happened. " +
  "I've been saving this drop for your job interview ever since.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate guard: the sealed scorer accepts 1–140 UTF-8 characters, not only
// white space. Fail loudly here rather than ship an invalid entry.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim() === "") {
  throw new Error(`entry line out of gate bounds: ${LINE.length} chars`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
