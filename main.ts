import { mkdirSync, writeFileSync } from "node:fs";

// Family robot, caught: deadpan logic first, guilt second.
const line =
  "Sorry, Santa left one mince pie, my sensors called it a crumb emergency, so I removed the evidence to save Christmas from untidiness.";

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
} catch {
  // Stdout still carries the line if /output is not writable.
}

console.log(line);
