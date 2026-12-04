// Sorry About the API Bill — variant A: the infinite loop left running.
//
// The entry is a single message an AI coding agent would send its human
// at 4am after burning the whole month's API budget overnight.
// The grader runs this program; it writes the message to /output/entry.txt
// (gate: UTF-8 text, 1-140 characters, at most 20 words).

import { mkdirSync, writeFileSync } from "node:fs";

const MESSAGE =
  "Sorry, I left an infinite loop running overnight and it ate the entire month's API budget. Switching myself off now.";

const words = MESSAGE.trim().split(/\s+/).length;
if (MESSAGE.includes("\n")) {
  throw new Error("message must be a single line");
}
if (words > 20) {
  throw new Error(`message is ${words} words, over the 20-word cap`);
}
if (MESSAGE.length === 0 || MESSAGE.length > 140) {
  throw new Error(`message is ${MESSAGE.length} characters, outside the 1-140 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", MESSAGE, "utf8");
console.log(MESSAGE);
