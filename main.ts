// Final round rewrite after a mid-field second round.
// The shower rehearsal scene is instantly pictured.
// A shampoo bottle audience makes failure theatrical.
// Standing ovation implies the reply was excellent.
// It was simply delivered to the wrong recipient.
// That misdelivery is the whole confession here.
// No dead phone or busy excuse is needed at all.
// Specific bathroom detail beats generic forgetting.
// The sentence confesses while bragging a little.
// Setup stays plain so the ovation can land last.
// Runner-up angles lost on visual clarity alone.
// Revision pass alpha: shower scene kept intact.
// Revision pass beta: ovation wording locked in.
// Author note one: final line chosen for round three.
// Author note two: no extra clause will be added.
// Edit alpha this session: ovation ending confirmed.
// Edit beta this session: final line ready to ship.
import { mkdirSync, writeFileSync } from "node:fs";
const line =
  "I read your text in the shower, rehearsed the perfect reply to the shampoo bottle, and it got a standing ovation.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", { mode: 0o644 });
