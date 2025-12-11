<!-- Repository-specific Copilot instructions: Playwright POM Demo -->
# Playwright_POM_Demo — Copilot instructions

Overview
- This repo is a small Playwright Page-Object-Model (POM) demo. Key folders:
  - `pages/` — page object classes (e.g. `pages/login.js`).
  - `tests/` — Playwright tests grouped by feature; `tests/demo` contains the active specs.
  - `playwright.config.js` — test runner configuration (projects, reporter, testDir).
  - `playwright-report/`, `test-results/` — outputs created by the test runner.

What to preserve when editing
- Page objects use named exports (`export class LoginPage {}`) and tests import them using relative paths (example: `import { LoginPage } from '../../pages/login'`). Keep named exports consistent — do not switch to default exports unless you update every import.
- Tests rely on Playwright fixtures (e.g. `test(async ({ page }) => { ... })`). Do not rewrite tests to assume global `page` unless intentionally changing fixtures.

Important conventions and patterns
- File naming: page classes are in `pages/` and use PascalCase class names; files are lowercased (e.g. `login.js` => `LoginPage`).
- Page object API: constructors accept a Playwright `page` object. Example usage in `tests/demo/login.spec.js`:
  - `const login = new LoginPage(page);`
  - `await login.gotoLoginPage();` or `await login.login(username, password);` (follow the implementation present in `pages/login.js`).
- Relative imports: tests in `tests/demo` commonly reach `pages` with `../../pages/...`. Verify import paths when moving files.

Developer workflows (commands)
- Install deps: `npm install`.
- Run all tests: `npx playwright test`.
- Run a specific spec: `npx playwright test tests/demo/login.spec.js`.
- Run a single browser (useful for debugging flaky browsers):
  - `npx playwright test --project=chromium`
  - `npx playwright test --project=chromium --headed --debug` (headed + debug tooling)
- Run with one worker (serial): `npx playwright test --workers=1`.

Playwright configuration notes
- The `playwright.config.js` sets `testDir: './tests/demo'` and defines three browser projects (`chromium`, `firefox`, `webkit`). When adding new tests, put them under `tests/demo` or update `playwright.config.js` accordingly.
- Reporter is set to `html` by default — CI may rely on `playwright-report/` outputs.

Typical edits an AI agent may be asked to perform
- Add or update a page object method: maintain the pattern `constructor(page) { this.page = page; this.locator = page.getBy... }` and use `this.page` for navigation and waits.
- Fix import path errors: check relative path depth from `tests/demo` to `pages/` (use `../../pages/<file>`).
- Update tests to use fixtures and avoid manual browser launches; prefer `test` fixture signatures provided by Playwright.

Examples from repository
- Page object: `pages/login.js` (named export `LoginPage`, locators initialized in constructor).
- Test: `tests/demo/login.spec.js` (imports `LoginPage`, uses `test` fixture and `page` argument).

Notes on module style
- `package.json` currently declares `"type": "commonjs"`, but the files use `import`/`export` syntax. The Playwright tooling and runner in this repo handle these modules — do not change `type` unless you fully validate module behavior across CI and local runs.

Troubleshooting hints
- If you see `Cannot find module './pages/login'`: verify the import path (`../../pages/login`) from the test's file location and that `pages/login.js` exports the expected named class.
- If tests time out on `webkit` locally, try running only `chromium` (`--project=chromium`) or use `--workers=1` and `--headed` for debugging.

When in doubt
- Follow existing patterns in `pages/` and `tests/demo`. If adding helpers, put them under a new `utils/` or `helpers/` directory and update imports accordingly.

If any of these project conventions are wrong or you want stricter rules (default exports, TypeScript, or different folder layout), tell me the desired convention and I will update the instructions and necessary files.

— End of file
