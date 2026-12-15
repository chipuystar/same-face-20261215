import { mkdirSync, writeFileSync } from "node:fs";

const entry = `SAME FACE: Mara Voss, 32
FACE LOCK: long oval,high cheekbones,narrow jaw,chin cleft; deep-set hazel almond eyes 1 eye-width apart,low straight dark brows; straight narrow nose,fuller lower lip; warm-olive skin,nose freckles,pores,mole under left eye; dark-brown centre-part,widow's-peak hairline.
STYLE+LIGHT LOCK: photoreal editorial,muted teal-amber,matte skin,fine grain; key diffused window left 45° 5600K,amber rim back-right,fill -2 stops; no flash/neon/red.
TEMPLATE: "[FACE]+[STYLE+LIGHT],[POSE=standing,gaze lens],[WARDROBE=charcoal coat],[CAMERA=85mm f/2.8 eye-level],[SCENE=studio]" Slots only change; new character=swap FACE block.
SCENES: 1) Rainy market—mole/freckles/hairline hold,left key. 2) Observatory—eye spacing/brows hold,amber rim. 3) Rooftop dawn—jaw/cleft/lips hold,grade holds.
CHECK pass/fail: mole left+freckles? eyes/brows/nose/lips/hairline match? key left,amber rim? no palette creep? skin textured,not plastic? hands 5 fingers? Fail=reject,redo slot only.`;

const required = [
  "FACE LOCK", "STYLE+LIGHT LOCK", "TEMPLATE", "SCENES", "CHECK pass/fail",
  "[POSE=", "[WARDROBE=", "[CAMERA=", "[SCENE=", "1)", "2)", "3)",
  "mole under left eye", "5600K", "Fail=reject",
];
const missing = required.filter((token) => !entry.includes(token));
if (entry.trim().length === 0 || entry.length > 999 || missing.length > 0) {
  console.error(`invalid entry: ${entry.length} chars, missing ${missing.join(", ")}`);
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry.length);
