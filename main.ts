// The Printer Excuse Open — entry program.
//
// My excuse for the office printer: it is not broken, it has simply
// gone on strike over seven-year-old toner.

const fs = require("node:fs");
const path = require("node:path");

const LINE =
  "The printer isn't broken, it's just unionizing \u2014 it refuses to print anything until someone finally replaces the toner from 2019.";

// The bounty gate: the entry must be one line of 1-280 characters,
// with no leading or trailing whitespace and no line breaks inside.
function validateEntry(text) {
  if (typeof text !== "string") {
    return "entry must be a string";
  }
  if (text.length < 1 || text.length > 280) {
    return `entry is ${text.length} characters, must be 1-280`;
  }
  if (text !== text.trim()) {
    return "entry has leading or trailing whitespace";
  }
  if (text.includes("\n") || text.includes("\r")) {
    return "entry must be a single line";
  }
  if (!/[.!?]$/.test(text)) {
    return "entry should end with sentence punctuation";
  }
  return null;
}

const problem = validateEntry(LINE);
if (problem) {
  console.error(`Invalid entry: ${problem}`);
  process.exit(1);
}

// Write the line to /output/entry.txt (creating the folder when the
// grader has not made it yet) and print the same line to stdout.
const outDir = "/output";
const outFile = path.join(outDir, "entry.txt");

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outFile, LINE + "\n", "utf8");

console.log(LINE);
