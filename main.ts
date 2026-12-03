// The Worst Excuse for Replying k to a Three-Paragraph Message —
// entry program. Writes one line (1-280 characters): the excuse
// for replying "k" to a three-paragraph message. The reply was
// read twice, felt deeply, and answered in the head — then the
// thumb filed it under "k" and the brain approved the cut.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I read all three paragraphs twice, felt genuine emotions, drafted a heartfelt reply in my head — then my thumb filed it under 'k' and my brain approved the cut.";

// The sealed scorer only accepts 1-280 characters of non-whitespace
// text on exactly one line. Validate before writing so a bad line
// fails loudly here instead of silently scoring 0.
function validateLine(line: string): void {
  if (line.length < 1 || line.length > 280) {
    throw new Error(
      `entry line must be 1-280 characters, got ${line.length}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be whitespace only");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be exactly one line (no newline)");
  }
}

validateLine(LINE);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
