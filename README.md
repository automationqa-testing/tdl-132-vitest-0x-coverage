# tdl-132-vitest-0x-coverage

QA test repo for TDL-132: a small TypeScript project pinned to **vitest 0.34.6** (before 1.0) with `@vitest/coverage-v8` 0.34.6.

- `npm test` runs the tests.
- `npm run coverage` runs them with coverage (`--coverage.enabled=true`).

Old vitest crashes on a bare `--coverage` followed by `--coverage.reporter=...` with
`Cannot create property 'reporter' on boolean 'true'`. This repo is used to check that the platform's vitest-coverage task works on vitest 0.x.

Some code (`upgradePlan`) is left untested on purpose, so coverage is below 100%.
