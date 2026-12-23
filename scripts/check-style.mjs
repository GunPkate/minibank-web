// Finds classes that break the design rules, and classes that produce no CSS.
// Reads className="...", cn(...) and cva(...) in src/.
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { compile } from "tailwindcss";
import ts from "typescript";

const root = process.argv[2] ?? "src";
const require = createRequire(import.meta.url);

const palette =
  "slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose|mauve|olive|mist|taupe";
const steps = "0|px|0\\.5|1|1\\.5|2|3|4|5|6|8|12|16|auto";
const colorUse =
  "bg|text|border(?:-[xytrblse])?|ring|fill|stroke|outline|divide|from|via|to|accent|caret|decoration|placeholder|shadow";

const rules = [
  [
    new RegExp(`^(${colorUse})-(${palette})-\\d`),
    "Tailwind palette color: use a token from color-tokens.md",
  ],
  [
    /^(bg|border|fill|stroke|from|via|to)-(white|black)(\/|$)/,
    "fixed white or black: use a surface token",
  ],
  [/\[#|\[(rgb|hsl|oklch)a?\(/i, "typed color: use a token"],
  [
    /^text-(xs|sm|base|lg|xl|\dxl)(\/|$)|^text-\[\d/,
    "font size outside typography.md",
  ],
  [/^leading-/, "each font size has its own line height"],
  [/^space-[xy]-/, "use gap-* on the parent"],
  [
    /^-?(ml|mr|pl|pr|left|right)-|^(text|float)-(left|right)$/,
    "use ms/me, ps/pe or start/end",
  ],
  [
    new RegExp(`^-?(p|m|gap)(?:[xytbse]|-[xy])?-(?!(?:${steps})$)(\\d|\\[)`),
    "spacing step outside spacing.md",
  ],
];

function check(candidate) {
  // Split "md:hover:p-4" at colons that are not inside [...] or (...)
  const parts = candidate.split(/:(?![^[]*\])(?![^(]*\))/);
  const base = parts.pop().replace(/^!|!$/g, "");
  if (parts.includes("dark") && new RegExp(`^(${colorUse})-`).test(base))
    return "no dark: colors, the tokens change by themselves";
  return rules.find(([pattern]) => pattern.test(base))?.[1];
}

/** Collects class names from the string literals below a node. */
function collect(node, add) {
  if (ts.isStringLiteralLike(node) || ts.isTemplateHead(node)) add(node);
  if (ts.isTemplateMiddle(node) || ts.isTemplateTail(node)) add(node);
  if (ts.isBinaryExpression(node)) {
    // In `size === "sm" && "p-4"`, "sm" is a value and not a class
    const op = node.operatorToken.kind;
    if (
      op === ts.SyntaxKind.EqualsEqualsEqualsToken ||
      op === ts.SyntaxKind.ExclamationEqualsEqualsToken
    )
      return;
  }
  if (ts.isPropertyAssignment(node)) {
    const name = node.name.getText().replace(/["']/g, "");
    if (name === "defaultVariants") return;
    if (name === "compoundVariants") {
      const visit = (n) => {
        if (
          ts.isPropertyAssignment(n) &&
          /^(class|className)$/.test(n.name.getText())
        )
          collect(n.initializer, add);
        else ts.forEachChild(n, visit);
      };
      return visit(node.initializer);
    }
    // cn({ "p-4": open }) puts the class in the key
    if (ts.isStringLiteral(node.name)) add(node.name);
    return collect(node.initializer, add);
  }
  ts.forEachChild(node, (child) => collect(child, add));
}

const found = []; // { file, line, name }
for (const entry of fs.readdirSync(root, {
  recursive: true,
  withFileTypes: true,
})) {
  if (!entry.isFile() || !/\.tsx?$/.test(entry.name)) continue;
  if (/\.test\.tsx?$/.test(entry.name)) continue;
  const file = path.join(entry.parentPath, entry.name);
  const source = ts.createSourceFile(
    file,
    fs.readFileSync(file, "utf8"),
    ts.ScriptTarget.Latest,
    true,
    file.endsWith("x") ? ts.ScriptKind.TSX : ts.ScriptKind.TS,
  );
  const add = (node) => {
    const line = source.getLineAndCharacterOfPosition(node.getStart()).line + 1;
    // A name that touches ${...} is incomplete, so it cannot be checked
    let text = node.text;
    if (ts.isTemplateHead(node) || ts.isTemplateMiddle(node))
      text = text.replace(/\S+$/, "");
    if (ts.isTemplateTail(node) || ts.isTemplateMiddle(node))
      text = text.replace(/^\S+/, "");
    for (const name of text.split(/\s+/).filter(Boolean))
      found.push({ file, line, name });
  };
  const visit = (node) => {
    if (
      ts.isJsxAttribute(node) &&
      /class(Name)?$/i.test(node.name.getText()) &&
      node.initializer
    )
      return collect(node.initializer, add);
    if (
      ts.isCallExpression(node) &&
      /^(cn|cva)$/.test(node.expression.getText())
    )
      return node.arguments.forEach((argument) => collect(argument, add));
    if (ts.isJsxAttribute(node) && node.name.getText() === "style") {
      const text = node.getText();
      if (/#[0-9a-f]{3,8}\b|rgba?\(|hsla?\(/i.test(text)) {
        const { line } = source.getLineAndCharacterOfPosition(node.getStart());
        found.push({ file, line: line + 1, name: text, why: "typed color" });
      }
    }
    ts.forEachChild(node, visit);
  };
  visit(source);
}

// Ask Tailwind which names produce CSS
const css = fs.readFileSync("src/app/globals.css", "utf8");
const compiler = await compile(css, {
  base: path.resolve("src/app"),
  loadStylesheet: async (id, base) => {
    if (id !== "tailwindcss") return { path: id, base, content: "" };
    const file = require.resolve("tailwindcss/index.css");
    const content = fs.readFileSync(file, "utf8");
    return { path: file, base: path.dirname(file), content };
  },
});
const marker = /^(group|peer)(\/[\w-]+)?$/; // real classes without CSS
const dead = new Set();
let output = compiler.build([]);
for (const name of new Set(found.filter((f) => !f.why).map((f) => f.name))) {
  const next = compiler.build([name]);
  if (next === output && !marker.test(name)) dead.add(name);
  output = next;
}

const problems = found.flatMap(({ file, line, name, why }) => {
  const reason =
    why ?? check(name) ?? (dead.has(name) && "unknown class: it makes no CSS");
  return reason ? [`${file}:${line}  ${name}  ${reason}`] : [];
});
if (problems.length) {
  console.error([...new Set(problems)].join("\n"));
  console.error(`\n${problems.length} style problem(s).`);
  process.exit(1);
}
console.log(`Style check passed: ${found.length} classes.`);
