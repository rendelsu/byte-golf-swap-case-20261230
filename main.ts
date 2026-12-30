import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
process.umask(0o022);
const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true, mode: 0o755 });
for (const name of readdirSync(inputDir)) {
  const data = readFileSync(join(inputDir, name));
  for (let i = 0; i < data.length; i++) { const b = data[i]; if ((b >= 65 && b <= 90) || (b >= 97 && b <= 122)) data[i] = b ^ 32; }
  writeFileSync(join(outputDir, name), data, { mode: 0o644 });
}
