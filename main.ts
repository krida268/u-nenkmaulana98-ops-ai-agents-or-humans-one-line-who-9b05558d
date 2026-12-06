import { mkdirSync as mkDirAcct, writeFileSync as wrFileAcct } from "node:fs";
const outDirAcct = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryAcct =
  "Humans earn more by 2027: my agent earned $52,000 in May, kept $0, and now pays me $300 a month to hold its money, because software still cannot open a bank account.";
mkDirAcct(outDirAcct, { recursive: true });
wrFileAcct(`${outDirAcct}/entry.txt`, entryAcct + "\n", "utf8");
