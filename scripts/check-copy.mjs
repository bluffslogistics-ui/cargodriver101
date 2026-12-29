import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

const roots = ["src", "content", "README.md"];
const banned = [
  /\bcertified\b/i,
  /\bcertification\b/i,
  /medcourier/i,
  /\bhipaa\b/i,
  /\bosha\b/i,
  /bloodborne/i,
];

async function walk(target) {
  const entries = await readdir(target, { withFileTypes: true }).catch(() => null);
  if (!entries) return [target];
  const files = [];
  for (const entry of entries) {
    const next = path.join(target, entry.name);
    if (entry.isDirectory()) files.push(...(await walk(next)));
    else if (/\.(tsx?|md|json|css|mjs)$/.test(entry.name)) files.push(next);
  }
  return files;
}

const files = [];
for (const root of roots) files.push(...(await walk(root)));

let failed = false;
for (const file of files) {
  const text = await readFile(file, "utf8");
  for (const pattern of banned) {
    if (pattern.test(text)) {
      console.error(`${file} matches ${pattern}`);
      failed = true;
    }
  }
}

if (failed) process.exit(1);
console.log(`copy check passed for ${files.length} files`);
