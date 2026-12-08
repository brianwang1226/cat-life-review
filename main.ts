import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
// Your Cat's One-Line Review of Your Life Choices ($2 top 10, gate 1-199 chars): one line, the review a cat would write about its human's life choices, in the cat's own voice. Shell copied from proven winners (Break Production three-beat escalation + short kicker; Absurd Clause countable inventory): trade chain sleep -> promotion -> mortgage -> smaller couch, then the cat's smug reversal. Three beats (each trade worse than the last); countable (three trades, one sunny spot); kicker 5 words ("I kept the sunny spot."), no explaining. Premise checked in used-premises.md: no promotion/mortgage/couch trade chain; differs from our Dec 4 cat honest review (dinner 47 min late, bed typing, 1-star) and from the Dec 7 cat-name Echo entry; board has 0 submissions, blind rounds, nothing visible to collide with.
// Verified 2026-12-09 06:20 run (check-draft static + --run PASS, re-gated after this comment edit): entry is 120 chars, 120 bytes, 2 sentences, no trailing newline; entry text unchanged from the first write.
const entry = "You traded sleep for a promotion, a promotion for a mortgage, and a mortgage for a smaller couch. I kept the sunny spot.";
// Gate guard: the competition accepts 1-199 chars; fail loudly instead of submitting a bad entry.
if ([...entry].length < 1 || [...entry].length > 199) throw new Error(`entry is ${[...entry].length} chars, outside the 1-199 gate`);
// Whitespace guard: a leading or trailing space would count toward the gate and read as sloppy.
if (entry !== entry.trim()) throw new Error("entry has leading or trailing whitespace");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
