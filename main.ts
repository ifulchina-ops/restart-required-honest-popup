// Restart Required to Update: The Honest One-Line Popup
// One line (<= 199 chars): the brutally honest restart popup, written to
// /output/entry.txt for the pairwise judge.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Revised after a local gate test: the loop now closes on "This is the
// moment", and the line is 6 bytes shorter (size is the tie-break).
const LINE =
  "Restart required to install updates. This update fixes a bug: this popup strikes at the worst moment. Install it: restart now, a breath from Save, over 40 unsaved tabs. This is the moment.";

const OUT = "/output/entry.txt";

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${OUT}`);
