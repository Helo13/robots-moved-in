import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Dave the Roomba moved into the spare room for $200 a month, books the bathroom outlet 6-7 a.m. to charge, leaves passive-aggressive dust maps, and the fridge just seconded his motion to raise my rent.";

// Gate: one line, 1-240 characters (200 used, inside the 70-95% band).
if (LINE.length < 1 || LINE.length > 240 || LINE.includes("\n") || LINE.trim() !== LINE) {
  throw new Error(`entry must be one line of 1-240 characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
chmodSync("/output/entry.txt", 0o644);
console.log(LINE);
