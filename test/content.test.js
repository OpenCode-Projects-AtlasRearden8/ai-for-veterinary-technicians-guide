import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (rel) => fs.readFileSync(path.join(root, rel), "utf8");
const exists = (rel) => fs.existsSync(path.join(root, rel));

const docsDir = path.join(root, "docs");
const docFiles = fs
  .readdirSync(docsDir)
  .filter((name) => name.endsWith(".md"))
  .sort();

const sitePages = ["site/index.html", "site/getting-started.html", "site/client-education.html", "site/ce-logs.html", "site/inventory-scheduling.html", "site/privacy.html", "site/printables.html"];
const printablePages = ["site/printables/ce-tracker.html", "site/printables/handout-template.html", "site/printables/privacy-checklist.html"];

function wordCount(text) {
  return text
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`[^`]*`/g, " ")
    .replace(/https?:\/\/\S+/g, " ")
    .split(/\s+/)
    .filter(Boolean).length;
}

function localTargetsFromMarkdown(text) {
  const targets = [];
  const pattern = /!?\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g;
  let match;
  while ((match = pattern.exec(text)) !== null) {
    targets.push(match[1]);
  }
  return targets;
}

function localTargetsFromHtml(text) {
  const targets = [];
  const pattern = /(?:href|src)="([^"]+)"/g;
  let match;
  while ((match = pattern.exec(text)) !== null) {
    targets.push(match[1]);
  }
  return targets;
}

function isExternal(target) {
  return /^(https?:|mailto:|tel:|data:|javascript:)/i.test(target) || target.startsWith("#");
}

function checkTargets(relFile, targets) {
  const baseDir = path.dirname(path.join(root, relFile));
  for (const raw of targets) {
    if (isExternal(raw)) continue;
    const withoutFragment = raw.split("#")[0].split("?")[0];
    if (!withoutFragment) continue;
    const resolved = path.resolve(baseDir, decodeURIComponent(withoutFragment));
    assert.ok(fs.existsSync(resolved), `${relFile} links to missing local target: ${raw}`);
  }
}

test("idea gate contains required lines and a BUILD verdict", () => {
  const idea = read("idea.md");
  for (const label of ["Problem:", "Who:", "Today:", "Alternatives:", "Why this wins:"]) {
    const line = idea.split("\n").find((row) => row.startsWith(label));
    assert.ok(line, `idea.md is missing ${label}`);
    assert.ok(line.length > label.length + 40, `${label} needs a specific example, not filler`);
  }
  assert.match(idea, /^VERDICT: BUILD$/m);
});

test("README has usage commands, credit, and license", () => {
  const readme = read("README.md");
  assert.match(readme, /^## Usage$/m);
  assert.match(readme, /npm test/);
  assert.match(readme, /python3 -m http\.server 8000/);
  assert.match(readme, /Asdale Dynamics, LLC/);
  assert.match(readme, /MIT/);
  assert.match(readme, /education only/i);
});

test("LICENSE is MIT with the exact required copyright line", () => {
  const license = read("LICENSE");
  assert.match(license, /^MIT License$/m);
  assert.ok(license.includes("Copyright (c) 2026 Asdale Dynamics, LLC"));
  assert.ok(license.includes("THE SOFTWARE IS PROVIDED \"AS IS\""));
});

test("manual has at least five docs and three substantial docs", () => {
  assert.ok(docFiles.length >= 5, "expected at least five Markdown docs");
  const lengths = docFiles.map((file) => ({
    file,
    words: wordCount(fs.readFileSync(path.join(docsDir, file), "utf8")),
  }));
  const substantial = lengths.filter((entry) => entry.words >= 3000);
  assert.ok(
    substantial.length >= 3,
    `expected at least three docs with 3000+ words; got ${JSON.stringify(lengths)}`,
  );
  const total = lengths.reduce((sum, entry) => sum + entry.words, 0);
  assert.ok(total >= 12000, `expected 12000+ total doc words; got ${total}`);
});

test("each core doc has a title, veterinarian verification language, and no filler", () => {
  const forbidden = /\bTODO\b|\bFIXME\b|\bTBD\b|lorem ipsum|under construction|coming soon|placeholder/i;
  for (const file of docFiles) {
    const rel = path.join("docs", file);
    const text = read(rel);
    assert.match(text, /^# \S/m, `${rel} needs an H1 title`);
    assert.match(text, /veterinarian/i, `${rel} must point readers back to a veterinarian`);
    assert.doesNotMatch(text, forbidden, `${rel} contains filler or unfinished markers`);
  }
});

test("Markdown local links resolve on disk", () => {
  for (const rel of ["README.md", "idea.md", ...docFiles.map((file) => path.join("docs", file))]) {
    checkTargets(rel, localTargetsFromMarkdown(read(rel)));
  }
});

test("HTML local links and assets resolve on disk", () => {
  for (const rel of [...sitePages, ...printablePages]) {
    assert.ok(exists(rel), `${rel} is missing`);
    checkTargets(rel, localTargetsFromHtml(read(rel)));
  }
});

test("site pages are complete static HTML documents", () => {
  for (const rel of [...sitePages, ...printablePages]) {
    const html = read(rel);
    assert.match(html, /^<!doctype html>/i, `${rel} needs a doctype`);
    assert.match(html, /<html lang="en">/, `${rel} needs a language`);
    assert.match(html, /<title>[^<]+<\/title>/, `${rel} needs a title`);
    assert.match(html, /<main[\s>]/, `${rel} needs a main landmark`);
    assert.match(html, /<\/html>\s*$/, `${rel} must close cleanly`);
    assert.doesNotMatch(html, /\bTODO\b|\bFIXME\b|\bTBD\b|lorem ipsum|under construction|coming soon|placeholder/i);
  }
});

test("printables include print styles and the promised fields", () => {
  const tracker = read("site/printables/ce-tracker.html");
  assert.match(tracker, /@media print/);
  assert.match(tracker, /<table/);
  assert.match(tracker, /Renewal date/i);

  const handout = read("site/printables/handout-template.html");
  assert.match(handout, /@media print/);
  assert.match(handout, /What this is/i);
  assert.match(handout, /When to call/i);

  const privacy = read("site/printables/privacy-checklist.html");
  assert.match(privacy, /@media print/);
  assert.match(privacy, /type="checkbox"/);
  assert.match(privacy, /client/i);
});

test("static site is self-contained and linked from the hub", () => {
  const index = read("site/index.html");
  assert.match(index, /assets\/style\.css/);
  assert.match(index, /client-education\.html/);
  assert.match(index, /printables\/ce-tracker\.html/);
  assert.match(index, /printables\/handout-template\.html/);
  assert.match(index, /printables\/privacy-checklist\.html/);
  assert.ok(exists("site/assets/style.css"));
});

test("project stays offline and avoids workflow automation", () => {
  const pkg = JSON.parse(read("package.json"));
  assert.equal(pkg.scripts.test, "node --test");
  assert.ok(!exists(".github/workflows"), "workflow files are out of scope");
  const joined = [...docFiles.map((file) => read(path.join("docs", file))), ...sitePages.map(read), ...printablePages.map(read)].join("\n");
  assert.doesNotMatch(joined, /sk-[A-Za-z0-9]{20,}/, "looks like an API key");
  assert.doesNotMatch(joined, /-----BEGIN [A-Z ]*PRIVATE KEY-----/, "looks like a private key");
});
