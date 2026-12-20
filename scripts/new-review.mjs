// Scaffold a movie or book review.
// Usage: npm run new-review -- movie "Title" 4.5
//        npm run new-review -- book "Title" 4
import fs from "node:fs";
import path from "node:path";

const [kind, title, rating] = process.argv.slice(2);
if (!["movie", "book"].includes(kind) || !title || !rating) {
  console.error('Usage: npm run new-review -- movie|book "Title" <rating 0.5-5>');
  process.exit(1);
}

const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const dir = path.resolve("src/content/reviews");
fs.mkdirSync(dir, { recursive: true });
const file = path.join(dir, `${kind}-${slug}.md`);
if (fs.existsSync(file)) {
  console.error(`${path.relative(process.cwd(), file)} already exists`);
  process.exit(1);
}
const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(file, `---
kind: ${kind}
title: ${JSON.stringify(title)}
creator: "" # ${kind === "movie" ? "director" : "author"}
# year: 2026
rating: ${Number(rating)}
date: "${today}"
---

Your review here. The first paragraph shows as the quote on the About page.
`);
console.log(`Created ${path.relative(process.cwd(), file)}`);
