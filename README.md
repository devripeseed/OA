# OA Monorepo

This repository contains two workspaces managed with Yarn:

- `backend` (NestJS API)
- `frontend` (React + Vite app)

## Package Manager Policy

Use Yarn only in this repository.

## Install Dependencies

```bash
yarn install
```

## Environment Setup

Environment examples are provided at:

- `.env.example` (monorepo overview)
- `backend/.env.example` (backend local runtime values)
- `frontend/.env.example` (frontend local values)

For SonarCloud in CI, configure these in GitHub repository settings:

- Repository Variable: `SONAR_PROJECT_KEY`
- Repository Variable: `SONAR_ORGANIZATION`
- Repository Secret: `SONAR_TOKEN`

## Run Development

```bash
yarn dev
```

Run single app:

```bash
yarn dev:backend
yarn dev:frontend
```

## Build

```bash
yarn build
```

## Lint

```bash
yarn lint
```

Fix lint issues:

```bash
yarn lint:fix
```

## Prettier

```bash
yarn format
yarn format:check
```

## Type Check

```bash
yarn typecheck
```

## Quality Gate

```bash
yarn quality:gate
```

This command runs lint, format check, type check, and tests.

## Git Hooks (lefthook)

Git hooks are managed by lefthook and installed through the root `prepare` script.

- `pre-commit`: runs lint-staged (ESLint fix + Prettier on staged files)
- `pre-push`: runs `yarn quality:gate`

If rules are not followed, push will be blocked.

## AI Coding Rules

AI assistant instructions are defined in `.github/copilot-instructions.md`.

The AI must follow repository standards before and during code changes, including Airbnb + Sonar-style quality rules.

## SonarCloud

SonarCloud workflow and scanner configuration are included:

- `.github/workflows/sonarcloud.yml`
- `sonar-project.properties`

Provide Sonar values through environment in your repository settings:

- GitHub Secret: `SONAR_TOKEN`
- GitHub Variable: `SONAR_PROJECT_KEY`
- GitHub Variable: `SONAR_ORGANIZATION`

No sensitive value needs to be hardcoded in project files.

## Test

```bash
yarn test
```
