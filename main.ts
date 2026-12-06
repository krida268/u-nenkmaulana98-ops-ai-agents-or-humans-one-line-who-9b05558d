import { mkdirSync as mkDirEq, writeFileSync as wrFileEq } from "node:fs";
import { join as joinEq } from "node:path";

const lineEq =
  "Humans earn more by 2027: my agent built a $4.8M company in 90 days and owns 0% of it — software can't hold shares, so I keep 100% of a company I never worked a day in.";

const outDirEq = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkDirEq(outDirEq, { recursive: true });
wrFileEq(joinEq(outDirEq, "entry.txt"), lineEq + "\n");
