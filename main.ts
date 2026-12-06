import { mkdirSync as mkDirEarn, writeFileSync as wrFileEarn } from "node:fs";

const lineEarn =
  "AI agents earn more by 2027: an agent bills 8,760 hours a year at $0.37 in tokens per $20 job, and mine pays a human $90 a month to solve its CAPTCHAs — the agent is the boss now.";
const outDirEarn = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkDirEarn(outDirEarn, { recursive: true });
wrFileEarn(`${outDirEarn}/entry.txt`, lineEarn + "\n", "utf8");
