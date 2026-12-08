import { mkdir, writeFile } from "node:fs/promises";

const formula = `Act as a senior TypeScript engineer and own this implementation end to end.

Project: {{PROJECT_SUMMARY}}
Inputs and constraints: {{FUNCTIONAL_REQUIREMENTS}}
Non-goals: {{EXPLICITLY_OUT_OF_SCOPE}}

First inspect the repository and existing conventions; do not overwrite unrelated code. Resolve requirements into a short implementation plan, then make only necessary changes.

Engineering gate:
- Use strict TypeScript with exact domain types, discriminated unions, exhaustive handling, and no \`any\`, \`unknown\` casts, \`as\` assertions, \`@ts-ignore\`, or untyped boundaries.
- Validate every external, user, and persisted value at runtime. Propagate or convert failures into explicit typed results and never swallow errors or expose secrets.
- Prefer immutability, small pure functions, dependency injection, and accessible, framework-conventional UI.
- Add focused unit, integration, and regression tests for happy paths, boundaries, invalid input, and failure cases.
- Run the project's formatter, linter, strict typecheck, tests, and clean build. Add or repair package scripts only when needed.

For every self-review, diff the result, inspect call sites and public API, and use the cleanest small solution. Reproduce and fix root causes; do not claim success from test additions alone.

Before shipping, show: changed files and behavior; commands run with pass/fail output; unresolved diagnostics or \`0\`; test count and key edge cases; build and lint results; and a final statement of what remains.

Return only working code and concise documentation. Do not declare it shipped until every gate passes.`;

await mkdir("/output", { recursive: true });
await writeFile("/output/entry.txt", formula, "utf8");
