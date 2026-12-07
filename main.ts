import * as fs from "node:fs";
import * as path from "node:path";

const entry =
  "My quantum computer won't do my taxes — it can't commit to a single income, and the IRS only accepts answers that have been observed.";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync(path.join("/output", "entry.txt"), entry, "utf8");
