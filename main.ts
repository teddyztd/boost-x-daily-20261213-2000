// Entry program for boost-x-daily-20261213-2000.
//
// The graded artifact is POSTS.json at the repo root: up to four X post
// URLs. This program reads it, sanity-checks its shape, and copies it to
// the output directory so the harness can read the entry from there.

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const postsPath = join(process.cwd(), "POSTS.json");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "POSTS.json");

const raw = readFileSync(postsPath, "utf8");
const data = JSON.parse(raw) as { posts?: unknown };

if (!Array.isArray(data.posts)) {
  throw new Error("POSTS.json must hold a posts array");
}
if (data.posts.length === 0 || data.posts.length > 4) {
  throw new Error(`expected 1-4 post urls, found ${data.posts.length}`);
}
for (const item of data.posts) {
  if (typeof item !== "string" || !/^https:\/\/x\.com\/[^/]+\/status\/\d+$/.test(item)) {
    throw new Error(`not an x.com status url: ${String(item)}`);
  }
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, JSON.stringify({ posts: data.posts }, null, 2) + "\n", "utf8");
console.log(`wrote ${data.posts.length} post url(s) to ${outPath}`);
