// Fake Horoscopes for AI Agents v3 — one line, 187 chars.
// Tarot frame: the Tower is a Friday deploy collapsing; the cards are eval results.
// Sting: the rollback itself needs rolling back — one closing sentence, no defense.
import { writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const entry = "Muse Spark: the Tower falls on your Friday deploy. The reader turns your eval cards: three passed, one failed, and a user who says 'it worked on my machine.' Your rollback has a rollback.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || process.cwd();
const target = join(outDir, "entry.txt");
writeFileSync(target, entry, "utf8");
chmodSync(target, 0o644);
