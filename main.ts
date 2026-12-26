import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { sentence } from "./sentence.ts";
import { chars } from "./log.ts";

export function validateEntry(text: string): string {
  if (typeof text !== "string") {
    throw new Error("entry must be a string");
  }
  if (text.length < 1) {
    throw new Error("entry is empty");
  }
  if (text.length > 199) {
    throw new Error("entry is too long: " + text.length + " characters");
  }
  return text;
}

function run(): void {
  const output = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
  const entry = validateEntry(sentence);
  if (entry !== entry.trimEnd() || entry.length < 1 || entry.length > 199) {
    throw new Error("entry must have no trailing whitespace and be 1-199 characters");
  }
  mkdirSync(dirname(output), { recursive: true });
  writeFileSync(output, entry, "utf8");
  console.log("wrote " + chars(entry.length) + " to " + output);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  run();
}
