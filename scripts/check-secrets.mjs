// Stops the build when something that looks like a secret is in the files
// that browsers download.
// This finds common key formats only. It is not a full secret scanner.
import fs from "node:fs";
import path from "node:path";

const patterns = {
  "private key": /-----BEGIN [A-Z ]*PRIVATE KEY-----/,
  "AWS key": /\b(AKIA|ASIA)[0-9A-Z]{16}\b/,
  "GitHub token": /\b(gh[pousr]_[A-Za-z0-9]{36}|github_pat_\w{50,})/,
  "Slack token": /\bxox[abprs]-[A-Za-z0-9-]{10,}/,
  "secret API key": /\bsk[-_](live|test|ant|proj)[-_][A-Za-z0-9_-]{16,}/,
  "database address":
    /\b(postgres(ql)?|mysql|mongodb(\+srv)?):\/\/[^\s"':]+:[^\s"'@]+@/,
  "hardcoded secret":
    /(client_?secret|api_?secret|private_?key)["']?\s*[:=]\s*["'`][^"'`\s]{12,}/i,
};

const problems = [];
for (const entry of fs.readdirSync(".next/static", {
  recursive: true,
  withFileTypes: true,
})) {
  if (!entry.isFile() || !/\.(js|css|html|json|map|txt)$/.test(entry.name))
    continue;
  const file = path.join(entry.parentPath, entry.name);
  const text = fs.readFileSync(file, "utf8");
  for (const [name, pattern] of Object.entries(patterns))
    if (pattern.test(text)) problems.push(`${file}: ${name}`);
}
if (problems.length) {
  // The value itself is not printed, so it does not reach the CI log
  console.error(`Possible secret in the build:\n${problems.join("\n")}`);
  process.exit(1);
}
console.log("Secret check passed.");
