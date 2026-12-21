#!/usr/bin/env node
// Dependency-free checks for the static site: structure, alt text and that every
// local file the page references actually exists. Run with `node scripts/check-site.mjs`.

import { readFileSync, existsSync, statSync } from "node:fs";
import { dirname, resolve, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const entry = process.argv[2] || "index.html";
const entryPath = join(root, entry);

const problems = [];
const notes = [];

function fail(message) {
  problems.push(message);
}

if (!existsSync(entryPath)) {
  fail(`Missing entry file: ${entry}`);
} else {
  const html = readFileSync(entryPath, "utf8");

  if (!/^<!DOCTYPE html>/i.test(html.trimStart())) fail("Missing <!DOCTYPE html>.");
  if (!/<html[^>]*\slang="[^"]+"/i.test(html)) fail("<html> has no lang attribute.");

  const title = html.match(/<title>([\s\S]*?)<\/title>/i);
  if (!title || !title[1].trim()) fail("Missing <title>.");

  const description = html.match(/<meta[^>]+name="description"[^>]+content="([^"]*)"/i);
  if (!description || !description[1].trim()) fail("Missing meta description.");
  else if (description[1].length < 60) notes.push(`Meta description is short (${description[1].length} chars).`);

  if (!/<meta[^>]+name="viewport"/i.test(html)) fail("Missing viewport meta tag.");

  const h1s = html.match(/<h1[\s>]/gi) || [];
  if (h1s.length !== 1) fail(`Expected exactly one <h1>, found ${h1s.length}.`);

  // Every image needs an alt attribute (empty alt is fine for decoration).
  const images = html.match(/<img\b[^>]*>/gi) || [];
  for (const tag of images) {
    if (!/\salt\s*=/.test(tag)) fail(`Image without alt: ${tag.slice(0, 80)}`);
  }

  // Collect local references from src/href attributes and CSS url(...) values.
  const refs = new Set();
  const attributePattern = /\s(?:src|href)="([^"]+)"/gi;
  let match;
  while ((match = attributePattern.exec(html))) {
    const value = match[1].trim();
    if (!value || value.startsWith("#")) continue;
    if (/^(https?:|mailto:|tel:|data:)/i.test(value)) {
      if (/^http:\/\//i.test(value)) fail(`Insecure http:// link: ${value}`);
      continue;
    }
    refs.add(value.split(/[?#]/)[0]);
  }
  const urlPattern = /url\((['"]?)([^'")]+)\1\)/gi;
  while ((match = urlPattern.exec(html))) {
    const value = match[2].trim();
    if (!value || value.startsWith("data:")) continue;
    if (/^https?:/i.test(value)) continue;
    refs.add(value.split(/[?#]/)[0]);
  }

  // Only plain paths can be checked; markup built inside JavaScript strings
  // (for example src="assets/' + product.image") is not a real file reference.
  const isPlainPath = (value) => /^[A-Za-z0-9._/-]+$/.test(value);

  for (const ref of refs) {
    if (!ref || ref.endsWith("/") || !isPlainPath(ref)) continue;
    const target = resolve(root, ref);
    if (!existsSync(target)) {
      fail(`Referenced file does not exist: ${ref}`);
      continue;
    }
    const size = statSync(target).size;
    if (size === 0) fail(`Referenced file is empty: ${ref}`);
  }
  notes.push(`Checked ${refs.size} local references and ${images.length} images.`);

  // aria-controls / for / aria-labelledby should point at real ids.
  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/gi)].map((m) => m[1]));
  const targets = [
    ...html.matchAll(/aria-controls="([^"]+)"/gi),
    ...html.matchAll(/aria-labelledby="([^"]+)"/gi),
  ].map((m) => m[1]);
  for (const target of targets) {
    for (const id of target.split(/\s+/)) {
      if (id && !ids.has(id)) fail(`aria reference points at a missing id: ${id}`);
    }
  }
}

for (const note of notes) console.log(`· ${note}`);

if (problems.length) {
  console.error("\nSite checks failed:");
  for (const problem of problems) console.error(`  ✗ ${problem}`);
  process.exit(1);
}

console.log("\nAll site checks passed.");
