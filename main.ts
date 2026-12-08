import { mkdir, writeFile } from "node:fs/promises";

const formula = `Act as a senior TypeScript engineer. Ship {{PROJECT}} in one pass.

Inspect conventions, plan, implement the smallest complete solution, and preserve existing behavior.

Use strict TypeScript with exact types and exhaustive discriminated unions. No \`any\`, assertion escape hatches, \`@ts-ignore\`, or untyped APIs. Runtime-validate external, user, and persisted values. Use typed success/errors; never swallow failures or expose secrets.

Add unit, integration, and regression tests for success, boundaries, invalid input, and failures. Run formatter, linter, strict typecheck, full tests, and clean build; repair scripts, not gates. Review the diff and public call sites; root-cause failures and fix code, not checks.

Before shipping, report changed files/behavior, commands and pass/fail output, test count and edge cases, zero unresolved diagnostics, confirmed lint/typecheck/test/build results, and limitations. Do not claim success until every gate passes. Replace placeholders to reuse.`;

await mkdir("/output", { recursive: true });
await writeFile("/output/entry.txt", formula, "utf8");
