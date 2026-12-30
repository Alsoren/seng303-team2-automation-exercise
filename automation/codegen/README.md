# Codegen recording: TC-LOGIN-003

`tc-login-003.recorded.ts` is the unedited output of Playwright codegen, recorded on December 30, 2026 in Chrome:

```
npx playwright codegen --channel=chrome --test-id-attribute=data-qa -o codegen/tc-login-003.recorded.ts https://automationexercise.com
```

The suite was first prepared with AI help and checked by the team, not from a recording. We recorded this flow later to check our
locators and page objects against what codegen suggests. Playwright does not run this file.

| Point | Codegen recording | Our script (`tests/f2-login.spec.ts`) |
| --- | --- | --- |
| Signup / Login link | Role and name; the name includes the icon character | Role and name `Signup / Login`, without the icon |
| Form fields and button | `getByTestId` with `data-qa` | The same, kept in `src/pages/LoginPage.ts` |
| Extra steps | Clicks on a field before typing, once twice | Not needed, removed |
| Password | Typed with `fill`, so it appears in reports | `fillSecret` keeps it out of reports |
| Checks | None | Error message shown, Signup / Login still visible, no "Logged in as" |
| Name and IDs | `test` | Case ID and risk ID: `TC-LOGIN-003 [R4]` |

Result: codegen chose the same field locators as our page object. The recording has no checks, so it cannot fail when
the login behaves wrongly. That part has to be written by the tester.
