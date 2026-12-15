# Playwright E2E Automation Project

[![Playwright Automation Tests](https://github.com/BhawanthaWarnasooriya99/Playwright-E2E-automation-project/actions/workflows/playwright.yml/badge.svg)](https://github.com/BhawanthaWarnasooriya99/Playwright-E2E-automation-project/actions/workflows/playwright.yml)

End-to-end UI tests for [Automation Exercise](https://automationexercise.com), built with Playwright and TypeScript using the Page Object Model.

## Features

- Runs on Chromium, Firefox and WebKit
- Runs tests in parallel locally, with automatic retries
- Generates unique user data for each test with Faker
- Provides shared fixtures that block third-party ads
- Saves screenshots, traces and videos to help debug failures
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
| One file | `npx playwright test tests/ui/authentication/signup.spec.ts` |
| Tests matching a title | `npx playwright test -g "home page is visible"` |
| Visible browser | `npx playwright test --headed` |
| UI mode | `npx playwright test --ui` |
| Debug mode | `npx playwright test --debug` |
| Open the last HTML report | `npx playwright show-report` |

The browser projects are `chromium`, `firefox` and `webkit`.

Tests run against the live public site, so a slow or unavailable site can cause failures. Some signup tests create real accounts with generated data, and not all of them delete the account afterwards.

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
| Login | Home page, navigation and login form visibility; signing in is not covered yet |
| Logout | Not covered yet |

## Project structure

```text
├── .github/workflows/playwright.yml   # CI workflow
├── config/                            # Environment URLs and types
├── src/
│   ├── fixtures/baseTest.ts           # Custom fixtures and ad blocking
│   ├── pages/                         # Page objects
│   └── test-data/
│       ├── factories/                 # Generated data (Faker)
│       └── static/                    # Fixed data
├── tests/ui/authentication/           # Signup, login and logout specs
└── playwright.config.ts               # Browsers, timeouts, retries, reporting
```

Import `test` and `expect` from `src/fixtures/baseTest.ts` in new specs to get the shared fixtures and ad blocking.

## Failures and reports

Failed tests are retried once locally and twice on CI. Screenshots and traces are kept for failures, and video is recorded on retries. These files are saved in `test-results/`, and the HTML report in `playwright-report/`.

## Continuous integration

GitHub Actions runs the suite on pushes and pull requests to `main`, and it can be started manually from the Actions tab. The HTML report and test results are uploaded as artifacts and kept for 14 days.

## Roadmap

Planned, not built yet:

- [ ] Login with valid and invalid credentials
- [ ] Logout
- [ ] Products, cart and checkout
- [ ] API tests

## License

[MIT](LICENSE)
