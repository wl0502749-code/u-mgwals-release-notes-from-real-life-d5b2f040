import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const entry =
  "v2.0.1 patch notes: Mondays arrive on time, the snooze button is nerfed, and 'adulting' shipped — nobody asked for it and no one can uninstall it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
chmodSync("/output/entry.txt", 0o644);
console.log(entry);
