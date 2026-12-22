import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import sharp from "sharp";
import { locales, parsePost } from "./blog-source.mjs";

function sourceFiles(directory, extension) {
  const files = readdirSync(directory, { withFileTypes: true }).filter(entry => entry.name.endsWith(extension));
  for (const entry of files) assert.ok(entry.isFile(), `Expected a regular file: ${directory}/${entry.name}`);
  return new Set(files.map(entry => entry.name));
}

const articles = sourceFiles("content/blog", ".md");
const covers = sourceFiles("public/blog-covers", ".webp");
assert.ok(covers.size > 0 && locales.length > 0, "Empty blog or locale list");
const expected = new Set();
for (const cover of covers) {
  const slug = cover.slice(0, -".webp".length);
  assert.match(slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
  const image = sharp(`public/blog-covers/${cover}`, { failOn: "error" });
  const { format, width, height } = await image.metadata();
  assert.equal(format, "webp", cover);
  await image.resize(32).toBuffer();
  for (const locale of locales) {
    const filename = slug + (locale === "en" ? "" : "." + locale) + ".md";
    expected.add(filename);
    assert.ok(articles.has(filename), `Missing translation: ${filename}`);
    const raw = readFileSync(`content/blog/${filename}`, "utf8");
    const post = parsePost(raw, filename);
    assert.equal(post.slug, slug, filename);
    assert.equal(post.locale, locale, filename);
    assert.ok(["draft", "published"].includes(post.status), `Invalid status: ${filename}`);
    assert.ok(post.title.trim() && post.excerpt.trim() && post.body.trim(), `Incomplete article: ${filename}`);
    assert.equal(post.ogImageUrl, `/blog-covers/${cover}`, filename);
    assert.equal(post.ogImageWidth, width, filename);
    assert.equal(post.ogImageHeight, height, filename);
    for (const [, lang, target] of raw.matchAll(/\]\((?:\/([a-z]{2}))?\/blog\/([a-z0-9-]+)[)#?]/g)) {
      const linked = target + (lang ? "." + lang : "") + ".md";
      assert.ok(articles.has(linked), `${filename}: missing link target ${linked}`);
    }
  }
}
for (const file of articles) assert.ok(expected.has(file), `Missing cover or unrecognized locale: ${file}`);
console.log(`Validated ${articles.size} translations and ${covers.size} covers.`);
