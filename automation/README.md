# Team 2 Automated Suite (Playwright)

SENG303 Team 2, Automation Exercise (automationexercise.com). Automates 22 High-priority cases from the
frozen Manual Suite v1.0: the 14 selected in Test Plan v1.2 (Section 5) and eight more payment cases for
risk R1 (TC-CHK-004, 008, 009, 014, 016, 018, 031, 032). Cases linked to open defects are expected to
fail until the site is fixed; they stay as regression checks. Expected per browser: 8 passed, 14 failed.

## Setup
```
cd automation
npm install
npx playwright install firefox   # the chrome project uses the Google Chrome installed on your computer
cp .env.example .env   # then fill in the values locally
```
`.env` is git-ignored. **Never commit the shared test password** or paste it into issues, sheets or code.

## Run
```
npm test                 # both browsers
npm run test:chrome
npm run test:firefox
npm run report           # open the HTML report
npm run test:report      # delivery run: suite cases only, no traces
npm run check:report     # scan the report for the test password
```
Tests run serially (one worker): the site is a shared public demo and cases reuse team accounts.

## Layout
- `playwright.config.ts` – Chrome and Firefox projects, serial run, trace on retry, screenshot on failure.
- `src/config.ts` – environment access (`requireEnv`).
- `src/pages/` – Page Object Model, one file per page: `HomePage`, `LoginPage` (login and New User Signup forms),
  `SignupPage`, `ProductPage`, `CartPage`, `CheckoutPage`, `PaymentPage`. The tests only call these actions, so a
  change on the site is fixed in one file. `shared.ts` holds helpers that several pages need.
- `src/data.ts` – all test data, fake only: unique team2-prefixed emails, valid user and card data, and the invalid
  card data for risk R1.
- `src/api.ts` – helpers for API 7, 11, 12, 13, 14. They read `responseCode` from the JSON body because the
  site returns HTTP 200 for every response and labels JSON as `text/html` (defects #14, #15).
- `src/fixtures.ts` – `cleanPage` (blocks ad hosts, dismisses consent banner) and `disposableUser`
  (creates an account with API 11, deletes it with API 12 after the test), plus one fixture per page object.
- `tests/` – `smoke.spec.ts` checks the setup, plus the automated F1, F2, and F3 specs covering all 22 selected cases.

## Reports & Evidence
- The delivery HTML report (generated with `npm run test:report`, checked with `npm run check:report`) is in `evidence/final/playwright`: 44 results, 16 passed and 28 failed. The README there explains the one result affected by site overload.  
## Rules
- Only fake, `team2`-prefixed data. Accounts created by a test are deleted afterwards.
- Accounts T2-01..T2-07 are never deleted or changed; tests that need to change one restore it.
- Screenshots and reports must not show passwords or personal data. Type passwords with `fillSecret`, not
  `fill`. Share a report only if it comes from `test:report` and `check:report` prints OK.
- Case IDs in test titles must match the frozen Manual Suite v1.0, followed by the risk ID (for example
  `TC-REG-001 [R2]`).
- Locators: `getByTestId` first (the site marks its fields with `data-qa`), then role or text. CSS only where the site
  offers none of these.
