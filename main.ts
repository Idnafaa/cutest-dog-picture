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

import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const OUTPUT_PATH = "/output/entry.png";

// The image sits beside this program in the repository root.
const SOURCE_PATH = join(dirname(fileURLToPath(import.meta.url)), "dog.png");

function deliver(): void {
  // Fail loudly with a clear message if the shipped portrait is missing,
  // rather than surfacing a raw ENOENT from the copy below.
  if (!existsSync(SOURCE_PATH)) {
    throw new Error(`portrait not found beside program: ${SOURCE_PATH}`);
  }
  // Make sure the destination folder exists before writing into it.
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  copyFileSync(SOURCE_PATH, OUTPUT_PATH);
}

function main(): void {
  deliver();
}

main();
