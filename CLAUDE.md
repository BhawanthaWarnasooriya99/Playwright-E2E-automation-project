# Project rules

Playwright + TypeScript UI tests for https://automationexercise.com, using the Page Object Model.

## Tests
- Import `test` and `expect` from `src/fixtures/baseTest.ts` in specs, never from `@playwright/test`.
- Group tests by feature in the existing numbered specs, for example `tests/ui/products/05-products.spec.ts`. Do not create one file per test.
- Get page objects from fixtures, for example `async ({ loginPage }) =>`. Do not use `new LoginPage(page)` in a test.
- Number test titles like the existing ones: `1. Verify that ...`.

## Page objects
- Put locators and actions in `src/pages/`, not in specs. Each page class extends `BasePage`.
- Check `BasePage` and the page class for an existing method before adding one.
- Register each new page class as a fixture in `src/fixtures/baseTest.ts`.
- Prefer `getByRole`, `getByLabel` and `getByText` over CSS selectors.

## Test data
- Use `createUser()` and `createContactMessage()` from `src/test-data/factories/` for generated data.
- Put fixed values, such as product names, in `src/test-data/static/`.

## Reliability
- Navigate with `waitUntil: 'domcontentloaded'`, not `networkidle`.
- Never use `waitForTimeout`. Use `expect` checks that wait automatically.
- The site is public and live. Create accounts only when a test needs one, and delete them afterwards.

## Running
- Run one spec on one browser first: `npx playwright test <file> --project=chromium`.
- Never read or print `.env`.
- After changing code, run `npm run lint` and fix all errors.