import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    // Hard rule: no source file over 300 lines. Split it instead.
    // scripts/check-rules.mjs enforces the same limit for CSS/Markdown
    // and the centralized-typography rule.
    files: ["src/**/*.{ts,tsx,js,jsx}", "scripts/**/*.mjs"],
    rules: {
      "max-lines": [
        "error",
        { max: 300, skipBlankLines: false, skipComments: false },
      ],
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Installed third-party skills, not project source:
    ".agents/**",
  ]),
]);

export default eslintConfig;
