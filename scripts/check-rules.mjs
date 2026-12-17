#!/usr/bin/env node
/*
 * Project hard rules, enforced by `npm run lint` and `npm run check:rules`.
 *
 * Rule 1 — no source file over 300 lines. Split a growing file into
 * logical components, hooks or utilities before it crosses the limit.
 * Scope: src/, scripts/ and root config/doc files. Excluded because they
 * are generated or third-party, not project source: package-lock.json,
 * node_modules/, .next/, .agents/ (installed skills), public/ assets.
 *
 * Rule 2 — typography only through the centralized .type-* classes in
 * src/styles/typography.css. No Tailwind text-size utilities, no inline
 * fontSize, and no font-size in any other CSS file.
 *
 * Rule 3 — page structure. Every page lives in its own folder under
 * src/app/(marketing)/ (home is (marketing)/(home)/ so its URL stays /).
 * Each page folder holds page.tsx plus a components/ folder; every
 * section of the page is a file in components/, and page.tsx only
 * imports and composes those sections.
 */
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { basename, dirname, extname, join, relative } from "node:path";

const ROOT = process.cwd();
const MAX_LINES = 300;
const TYPOGRAPHY_FILE = "src/styles/typography.css";
const TEXT_EXTENSIONS = new Set([
  ".ts",
  ".tsx",
  ".js",
  ".jsx",
  ".mjs",
  ".css",
  ".md",
  ".mdc",
  ".json",
]);
const SKIP_DIRS = new Set([
  "node_modules",
  ".next",
  ".git",
  ".agents",
  "public",
  "out",
  "build",
]);
const SKIP_FILES = new Set(["package-lock.json", "next-env.d.ts"]);

function collectFiles(dir, files = []) {
  for (const entry of readdirSync(dir)) {
    if (SKIP_DIRS.has(entry)) continue;
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) {
      collectFiles(full, files);
    } else if (
      TEXT_EXTENSIONS.has(extname(entry)) &&
      !SKIP_FILES.has(entry)
    ) {
      files.push(full);
    }
  }
  return files;
}

const scanRoots = ["src", "scripts", ".cursor"].map((dir) => join(ROOT, dir));
const rootFiles = readdirSync(ROOT)
  .filter(
    (entry) =>
      TEXT_EXTENSIONS.has(extname(entry)) && !SKIP_FILES.has(entry),
  )
  .map((entry) => join(ROOT, entry))
  .filter((full) => statSync(full).isFile());

const files = [...scanRoots.flatMap((dir) => collectFiles(dir)), ...rootFiles];
const violations = [];

// Tailwind text-size utilities only (text-black / text-center are fine).
const TEXT_SIZE_UTILITY =
  /\btext-(?:xs|sm|base|lg|xl|[2-9]xl)\b|\btext-\[/;
const INLINE_FONT_SIZE = /\bfontSize\s*:/;
const CSS_FONT_SIZE = /font-size\s*:/;

for (const full of files) {
  const rel = relative(ROOT, full);
  const content = readFileSync(full, "utf8");
  const lines = content.split("\n");
  const lineCount = content.endsWith("\n") ? lines.length - 1 : lines.length;

  if (lineCount > MAX_LINES) {
    violations.push(
      `${rel}: ${lineCount} lines (limit ${MAX_LINES}) — split this file`,
    );
  }

  if (!rel.startsWith("src/") || rel === TYPOGRAPHY_FILE) continue;

  lines.forEach((line, index) => {
    const at = `${rel}:${index + 1}`;
    if (TEXT_SIZE_UTILITY.test(line)) {
      violations.push(
        `${at}: Tailwind text-size utility — use a .type-* class from ${TYPOGRAPHY_FILE}`,
      );
    }
    if (INLINE_FONT_SIZE.test(line)) {
      violations.push(
        `${at}: inline fontSize — use a .type-* class from ${TYPOGRAPHY_FILE}`,
      );
    }
    if (extname(rel) === ".css" && CSS_FONT_SIZE.test(line)) {
      violations.push(
        `${at}: font-size outside ${TYPOGRAPHY_FILE} — add or use a .type-* class there`,
      );
    }
  });
}

// Rule 3: every page in its own (marketing)/<page>/ folder, sections in
// its components/ folder, page.tsx only imports and composes them.
for (const full of files) {
  const rel = relative(ROOT, full);
  if (basename(rel) !== "page.tsx") continue;

  if (!rel.startsWith("src/app/(marketing)/")) {
    violations.push(
      `${rel}: page outside src/app/(marketing)/ — every page gets its own folder inside (marketing)`,
    );
    continue;
  }

  const componentsDir = join(dirname(full), "components");
  const sectionFiles = existsSync(componentsDir)
    ? readdirSync(componentsDir).filter((entry) => entry.endsWith(".tsx"))
    : [];
  if (sectionFiles.length === 0) {
    violations.push(
      `${rel}: no sections in ${relative(ROOT, componentsDir)}/ — page sections belong in the page folder's components/`,
    );
  }

  const content = readFileSync(full, "utf8");
  if (!/from\s+["']\.\/components\//.test(content)) {
    violations.push(
      `${rel}: page.tsx must import its sections from ./components/ and only compose them`,
    );
  }
}

if (violations.length > 0) {
  console.error(`Hard rule violations (${violations.length}):`);
  for (const violation of violations) console.error(`  - ${violation}`);
  process.exit(1);
}

console.log(
  `Hard rules OK: ${files.length} files checked, none over ${MAX_LINES} lines, typography centralized, page structure followed.`,
);
