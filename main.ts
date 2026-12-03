import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Seven-Day Desk-Break Plan: one 5-minute routine a day, no equipment.
// Every day ends with 3 slow breaths; each day names the strain it eases.
// Verified locally: entry.txt is 975 characters including the trailing
// newline (989 bytes), inside the 1-1000 character gate.
const plan = `Seven days against desk strain: 5 minutes a day, no equipment. Move gently, breathe normally, stop if it hurts.
Every day ends with 3 slow breaths: in 4 counts, out 6.
Day 1 — Stiff neck, 10:30: chin tucks x8; ear-to-shoulder hold 10s each side; slow shoulder rolls x10.
Day 2 — Tight shoulders, 10:30: blade squeezes x10, hold 5s; arm circles x8 each way; chest opener 15s.
Day 3 — Aching wrists, 14:00: wrist circles x10 each way; prayer stretch, palms together, 15s; finger spreads x5, hold 5s.
Day 4 — Stiff hips, 14:00: seated march x20; ankle circles x10 each way; standing calf raises x12, hold chair.
Day 5 — Tired eyes, 15:30: gaze 20 feet away 20s, x3; slow blinks x10; warm palms over eyes 20s.
Day 6 — Slumped posture, 15:30: sit tall, chin tucked, blades down; seated cat-cow x5; stand, reach up 10s; seated twist 15s each side.
Day 7 — Shallow breathing, 16:00: breathe in 4, out 6, x6; neck half-circles x4 each way; reach arms up 10s, then shoulder rolls x5.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), plan + "\n", "utf8");
