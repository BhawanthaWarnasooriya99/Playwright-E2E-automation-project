# Playwright E2E Automation Project

[![Playwright Automation Tests](https://github.com/BhawanthaWarnasooriya99/Playwright-E2E-automation-project/actions/workflows/playwright.yml/badge.svg)](https://github.com/BhawanthaWarnasooriya99/Playwright-E2E-automation-project/actions/workflows/playwright.yml)

End-to-end UI tests for [Automation Exercise](https://automationexercise.com), built with Playwright and TypeScript using the Page Object Model.

## Features

- Runs on Chromium, Firefox and WebKit
- Retries failed tests automatically
- Generates unique test data with Faker
- Provides page objects through shared fixtures that also block third-party ads
- Saves screenshots, traces and videos to help debug failures
- Checks code with ESLint, including Playwright-specific rules
- Runs in Docker, with no local browser install
- Runs on GitHub Actions for every push and pull request to `main`

## Getting started

You need [Git](https://git-scm.com) and a current LTS version of [Node.js](https://nodejs.org).

```bash
git clone https://github.com/BhawanthaWarnasooriya99/Playwright-E2E-automation-project.git
cd Playwright-E2E-automation-project
npm ci
npx playwright install
```

## Running the tests

| Task | Command |
| --- | --- |
| All tests in all browsers | `npx playwright test` |
| One browser | `npx playwright test --project=chromium` |
| One file | `npx playwright test tests/ui/products/05-products.spec.ts` |
| Tests matching a title | `npx playwright test -g "home page is visible"` |
| Visible browser | `npx playwright test --headed` |
| UI mode | `npx playwright test --ui` |
| Debug mode | `npx playwright test --debug` |
| Open the last HTML report | `npx playwright show-report` |

The browser projects are `chromium`, `firefox` and `webkit`. Tests run one at a time by default; add `--workers=4`, for example, to run them in parallel.

Tests run against the live public site, so a slow or unavailable site can cause failures. Some signup, login and logout tests create real accounts with generated data, and not all of them delete the account afterwards.

### With Docker

With [Docker](https://www.docker.com) installed, you can run the tests without installing Node.js or the browsers:

```bash
# All tests in all browsers
docker compose run --rm --build tests

# One browser
docker compose run --rm --build tests npx playwright test --project=chromium
```

Reports and test results are saved to the same local folders as a normal run.

## Environments

`TEST_ENV` selects the environment and defaults to `qa`, the only one currently configured:

```bash
npx cross-env TEST_ENV=qa npx playwright test
```

To add another, such as staging, add an entry to `config/environments.ts` and pass its key as `TEST_ENV`. An unknown name stops the run with an `Invalid environment` error.

## Test coverage

| Area | Status |
| --- | --- |
| Signup | Form, account details, account creation and deletion |
| Login | Login form, valid and invalid login, account deletion |
| Logout | Return to the login page after logging out |
| Contact Us | Navigation, form submission with a file upload, return to the home page |
| Products | Product list, search, category and brand filters, product details |
| Cart |

## Project structure

```text
├── .claude/agents/                    # Playwright planner, generator and healer agents
├── .github/workflows/playwright.yml   # CI workflow
├── config/                            # Environment URLs and types
├── specs/                             # Test plans
├── src/
│   ├── fixtures/baseTest.ts           # Custom fixtures and ad blocking
│   ├── pages/                         # Page objects
│   └── test-data/
│       ├── factories/                 # Generated data (Faker)
│       ├── files/                     # Files used in upload tests
│       └── static/                    # Fixed data
├── tests/ui/
│   ├── authentication/                # Signup, login and logout specs
│   ├── contactus/                     # Contact Us spec
│   └── products/                      # Products and product details spec
├── CLAUDE.md                          # Project rules for Claude Code
├── Dockerfile, compose.yml            # Docker setup
├── eslint.config.mjs                  # Lint rules
└── playwright.config.ts               # Browsers, timeouts, retries, reporting
```

## Writing tests

- Import `test` and `expect` from `src/fixtures/baseTest.ts`, not from `@playwright/test`, to get the shared fixtures and ad blocking.
- Put locators and actions in a page class in `src/pages/` that extends `BasePage`, and register it as a fixture in `baseTest.ts`.
- Use `expect` checks that wait automatically instead of `waitForTimeout` or `networkidle`.

Run the linter before you commit:

```bash
npm run lint
npm run lint:fix   # also fixes what it can
```

### Playwright agents

The repository includes [Playwright Test Agents](https://playwright.dev/docs/test-agents) for Claude Code. The planner explores the site and writes a test plan in `specs/`, the generator turns a plan into tests, and the healer debugs failing tests. They use the MCP server in `.mcp.json`, which is set up for Windows.

## Failures and reports

Failed tests are retried up to twice, both locally and on CI. Screenshots and traces are kept for failures, and video is recorded on retries. These files are saved in `test-results/`, and the HTML report in `playwright-report/`.

## Continuous integration

GitHub Actions runs the suite on pushes and pull requests to `main`, and it can be started manually from the Actions tab. The HTML report and test results are uploaded as artifacts and kept for 14 days.

## License

[MIT](LICENSE)
