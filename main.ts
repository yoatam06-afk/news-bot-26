import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const moduleDir = dirname(fileURLToPath(import.meta.url));
const src = resolve(moduleDir, "entry.png");
const dest = "/output/entry.png";

const bytes = readFileSync(src);

mkdirSync(dirname(dest), { recursive: true });
writeFileSync(dest, bytes);

console.log(`copied ${bytes.length} bytes: ${src} -> ${dest}`);
