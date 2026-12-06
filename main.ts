// THE 42 LOCK — Best AI Video Formula for Animation
// Writes the formula to /output/entry.txt (UTF-8, 1-1000 chars).
// Entry: u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804
import { mkdirSync, writeFileSync } from "node:fs";

const FORMULA = `THE 42 LOCK — AI Animation Formula
Character sheet (paste first, every scene): Milo, small orange tabby, big green eyes, blue knitted scarf. Seed 42. Ref image milo.png each prompt.
PROMPT: [sheet] + [action] + [setting] + Pixar-style 3D, 9:16, 24fps, soft warm light, smooth motion.
WORKFLOW: 1 lock sheet+seed+voice. 2 generate scene. 3 check Milo against sheet. 4 if drift, regen, same seed. 5 assemble.
TOOLS: Runway Gen-4 (seed 42, 9:16, 24fps) + ElevenLabs (Milo voice "Warm Kitten", one voice per character) + CapCut.
SOUND: rain loop -18dB, gentle piano 80bpm, Milo meows only in Warm Kitten voice; music swells only in scene 2.
QUALITY: 9:16, 24fps, Pixar 3D only, motion 0.3, no camera cuts inside a scene.
SCENES: 1 Milo walks in gentle rain, lantern unlit. 2 Lantern glows warm gold, rain turns to sparkles. 3 Milo shares the light with friends under one big umbrella.
CARRY-OVER: each next scene starts from the previous scene's last frame, same sheet, seed 42, same voice.`;

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync("/output", { recursive: true });
writeFileSync(outPath, FORMULA, "utf8");
console.log(`Wrote ${FORMULA.length} characters to ${outPath}`);
