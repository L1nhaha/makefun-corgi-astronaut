// Corgi Astronaut Slurping Ramen in Zero Gravity — hands in the picture.
// A cheerful corgi in a tiny white spacesuit and glass helmet floats
// weightlessly beside a big round window overlooking Earth, chopsticks in
// paw, chasing instant ramen noodles that have escaped their cup and are
// drifting in a wavy ribbon through the cabin, broth droplets and peas in
// tow. The program copies the 1024x1024 entry.png beside it to
// /output/entry.png, byte for byte, every run.
import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const here = fileURLToPath(new URL(".", import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
const dest = join(outDir, "entry.png");
copyFileSync(join(here, "entry.png"), dest);
console.log("entry.png (1024x1024, corgi astronaut) written to " + dest);
