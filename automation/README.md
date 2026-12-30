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
```
No password, account or `.env` file is needed: every test creates its own account through the API and deletes it
afterwards. `.env.example` lists two optional settings. `.env` is git-ignored.

## Run
```
npm test                 # both browsers
npm run test:chrome
npm run test:firefox
npm run report           # open the HTML report
```

Three packs for the delivery, each in Chrome and with its own report in `reports/<pack>_<date>_<time>`:

| Command | What it runs | Expected result |
| --- | --- | --- |
| `npm run test:passing` | The 8 cases without an open defect | 8 passed, about 2 minutes |
| `npm run test:known-defects` | The 14 cases linked to open defects | 14 failed, because the site accepts invalid data |
| `npm run test:deliberate-failure` | TC-CHK-001 with a wrong expected text on purpose | 1 failed, with a trace and a screenshot |

Open a report with `npx playwright show-report reports/<folder>`. Before sharing one, team members can run
`npm run check:report -- reports/<folder>`. It scans the report and its trace files:

- Shared team password: `OK`, `SHARED PASSWORD FOUND` (do not share the report), or `SKIPPED` when
  `TEAM2_TEST_PASSWORD` is not set in `.env`. The tests do not use this password.
- Throwaway passwords of the test accounts: `OK` or `NOTE`. The deliberate failure report has a trace, so a note is
  normal there. The tests delete these accounts, so the passwords no longer work.

The demo site sometimes answers with "This website is under heavy load (queue full)". The run then ends with
`SITE OVERLOADED, this run is not valid` and the names of the tests it stopped. Wait a few minutes and run again. The
check knows only this page: after other site problems, such as a timeout, read the error messages.

Tests run serially (one worker): the site is a shared public demo and parallel runs overload it.

## Layout
- `playwright.config.ts` – Chrome and Firefox projects, serial run, trace on retry, screenshot on failure.
- `src/config.ts` – site address, email prefix and the throwaway password, which is made up for each run.
- `src/pages/` – Page Object Model, one file per page: `HomePage`, `LoginPage` (login and New User Signup forms),
  `SignupPage`, `ProductPage`, `CartPage`, `CheckoutPage`, `PaymentPage`. The tests only call these actions, so a
  change on the site is fixed in one file. `shared.ts` holds helpers that several pages need.
- `src/data.ts` – all test data, fake only: unique team2-prefixed emails, valid user and card data, and the invalid
  card data for risk R1.
- `src/api.ts` – helpers for API 7, 11, 12, 13, 14. They read `responseCode` from the JSON body because the
  site returns HTTP 200 for every response and labels JSON as `text/html` (defects #14, #15).
- `src/fixtures.ts` – `cleanPage` (blocks ad hosts, dismisses consent banner) and `disposableUser`
  (creates an account with API 11, deletes it with API 12 after the test), plus one fixture per page object.
- `codegen/` – one flow recorded with Playwright codegen and a comparison with our script. It is not part of the suite.
- `src/overloadReporter.ts` – prints a warning when the site was overloaded during a run (risk R12).
- `deliberate-failure/` – one test with a wrong expected value. It never runs with the suite.
- `tests/` – `smoke.spec.ts` checks the setup, plus the automated F1, F2, and F3 specs covering all 22 selected cases.

## Reports & Evidence
- The HTML report of the December runs (Chrome and Firefox, before the page objects and the packs) is in `evidence/final/playwright`: 44 results, 16 passed and 28 failed. The README there explains the one result affected by site overload.  
## Differences from the frozen cases
The expected results are the same as in Manual Suite v1.0. Only the accounts differ:

| Cases | Frozen case | Script |
| --- | --- | --- |
| TC-LOGIN-001, TC-CHK-001 to 032 | T2-01 | New account with the same name and address as T2-01 |
| TC-LOGIN-002, TC-REG-016 | T2-07 | New account |
| TC-LOGIN-004 | Account from TC-API-001 | New account created through API 11 |
| TC-CHK-021 | T2-02, address restored after the test | New account, deleted after the test |
| TC-REG-001, 002, 004 | Fixed email addresses | New address for each run |

## Rules
- Only fake, `team2`-prefixed data. Accounts created by a test are deleted afterwards.
- The team accounts T2-01..T2-07 are not used by the scripts. Never delete them.
- Screenshots and reports must not show passwords or personal data. Type passwords with `fillSecret`, not
  `fill`. Run `check:report` before sharing a report. Never share one with `SHARED PASSWORD FOUND`.
- Case IDs in test titles must match the frozen Manual Suite v1.0, followed by the risk ID (for example
  `TC-REG-001 [R2]`).
- Locators: `getByTestId` first (the site marks its fields with `data-qa`), then role or text. CSS only where the site
  offers none of these.
