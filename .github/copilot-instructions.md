# OA Coding Guardrails

These instructions are mandatory for all AI-assisted code changes in this repository.

## Required workflow before writing code

1. Read the target files and nearby modules before editing.
2. Reuse existing patterns and utilities; avoid duplicate logic.
3. Identify security, reliability, and maintainability risks before implementing.
4. Keep functions small and easy to test.

## Quality rules to follow

1. Follow Airbnb style and repository ESLint rules.
2. Follow Sonar-style clean code principles:
   - Keep cognitive complexity low.
   - Avoid duplicated branches/functions/conditions.
   - Avoid redundant jumps and useless catch blocks.
   - Prefer direct and readable returns.
3. Use explicit types; do not use `any`.
4. Boolean variable/parameter/property names must start with: `is`, `has`, `can`, `should`, `did`, `will`.
5. Do not introduce dead code, commented-out code blocks, or TODO placeholders without issue context.

## Validation before finalizing

Before considering a change complete, ensure all pass:

1. `yarn lint`
2. `yarn format:check`
3. `yarn typecheck`
4. `yarn test`

If a command fails, fix the issue and rerun validation.
