// Gold or Bitcoin: One Line, One Year Out
// Writes exactly one line of plain text to /output/entry.txt and prints it.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Bitcoin: capped supply halves while gold mines ~1.5% more yearly — scarcity compounds; the risk is a 50% drawdown, but gold can't beat it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
