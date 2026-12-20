// Scaffold a new journal post as a draft.
// Usage: npm run new-post -- "Post title" [tag1,tag2]
import fs from "node:fs";
import path from "node:path";

const [title, tagArg = ""] = process.argv.slice(2);
if (!title) {
  console.error('Usage: npm run new-post -- "Post title" [tag1,tag2]');
  process.exit(1);
}

const dir = path.resolve("src/content/blog");
const nums = fs.readdirSync(dir)
  .map((d) => /^(\d+)-/.exec(d)?.[1])
  .filter(Boolean)
  .map(Number);
const next = String((nums.length ? Math.max(...nums) : 0) + 1).padStart(2, "0");
const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const folder = path.join(dir, `${next}-${slug}`);
fs.mkdirSync(folder, { recursive: true });

const today = new Date();
const date = `${String(today.getMonth() + 1).padStart(2, "0")}/${String(today.getDate()).padStart(2, "0")}/${today.getFullYear()}`;
const tags = tagArg.split(",").map((t) => t.trim()).filter(Boolean);

const file = path.join(folder, "index.md");
fs.writeFileSync(file, `---
title: ${JSON.stringify(title)}
description: ""
date: "${date}"
tags: ${JSON.stringify(tags)}
# builtWith: "Expo · TypeScript · Claude Code"
# project: "guitar-journal"
draft: true
---

`);
console.log(`Created ${path.relative(process.cwd(), file)} (draft: true)`);
