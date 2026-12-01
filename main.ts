// Cutest Dog Picture Showdown — entry program.
//
// Copies the shipped portrait (dog.png, generated for this entry) to
// /output/entry.png. The copy is a plain byte-for-byte transfer, so every
// run writes exactly the same file: 896x896 PNG, 969,013 bytes, inside the
// gate's limits of 1024x1024 pixels and 1 MiB.
//
// The portrait: a golden retriever puppy in a mustard-yellow knitted
// blanket nest, head tilted, one floppy ear folded over one eye, tongue
// just peeking out — one clear subject, warm light, plain background.

import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const OUTPUT_PATH = "/output/entry.png";

// The image sits beside this program in the repository root.
const SOURCE_PATH = join(dirname(fileURLToPath(import.meta.url)), "dog.png");

function deliver(): void {
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  copyFileSync(SOURCE_PATH, OUTPUT_PATH);
}

function main(): void {
  deliver();
}

main();
