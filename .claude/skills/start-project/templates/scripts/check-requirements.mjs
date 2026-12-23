// Checks that every requirement has a test with its ID, and every tested ID
// has a requirement. IDs in the "Not automated yet" table are skipped.
import fs from "node:fs";
import path from "node:path";

const text = fs
  .readFileSync("REQUIREMENTS.md", "utf8")
  .replace(/<!--[\s\S]*?-->/g, ""); // examples in comments do not count
const id = /\bN?FR-\d+/g;

// A requirement is defined as **FR-01 Name.** or in the first cell of a table
const defined = new Set();
for (const line of text.split("\n")) {
  const match = line.match(/^(?:\*\*|\|\s*)(N?FR-\d+)\b/);
  if (match) defined.add(match[1]);
}
const manual = new Set(
  (text.split(/^## .*Not automated yet.*$/m)[1] ?? "")
    .split(/^## /m)[0]
    .match(id) ?? [],
);

const tested = new Set();
for (const folder of ["e2e", "src"]) {
  for (const entry of fs.readdirSync(folder, {
    recursive: true,
    withFileTypes: true,
  })) {
    if (!entry.isFile() || !/\.(spec|test)\.tsx?$/.test(entry.name)) continue;
    const code = fs.readFileSync(
      path.join(entry.parentPath, entry.name),
      "utf8",
    );
    // Only names of tests that run: test("FR-01 ...") but not test.skip(...)
    for (const [, name] of code.matchAll(/\b(?:test|it)\(\s*["'`]([^"'`]+)/g))
      for (const found of name.match(id) ?? []) tested.add(found);
  }
}

const problems = [
  ...[...defined]
    .filter((x) => !tested.has(x) && !manual.has(x))
    .map((x) => `${x} has no test`),
  ...[...tested]
    .filter((x) => !defined.has(x))
    .map((x) => `${x} is tested but not in REQUIREMENTS.md`),
  ...[...manual]
    .filter((x) => tested.has(x))
    .map((x) => `${x} has a test now: remove it from "Not automated yet"`),
];
if (defined.size === 0) problems.push("REQUIREMENTS.md defines no IDs");
if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log(
  `Requirements check passed: ${defined.size} defined, ${tested.size} tested, ${manual.size} manual.`,
);
