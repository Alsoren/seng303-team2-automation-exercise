# AI-3 · Execution of AI-generated cases

SENG303 · Team 2 · Automation Exercise · 23–24 December 2026  
Executed by Bekir Kaan Çalışkan · UI: Chrome 159.0.8154.59, Windows 11 26H2 · API: Postman desktop, environment "Team 2 - local (do not commit)"

[AI-1](AI-1.md) · [AI-2](AI-2.md) · [AI-1 clean run](AI-1-clean-run.txt)

## Result

| In scope | Pass | Fail | Blocked | Not run |
|---|---|---|---|---|
| 15 | 14 | 1 | 0 | 0 |

The scope comes from [AI-2](AI-2.md): the 11 original proposals that are not duplicates of Manual Suite v1.0, plus the 4 clean-run cases that are new coverage. The 9 duplicates were not executed. AI-F1-01 and AI-F2-04 had been run before that decision and are listed under extra runs.

The one failure is **CLN-F1-003**: the signup form accepts `alex@example`, an address without a domain extension. The failure was confirmed by a re-run.

## How the cases were run

- The expected result of each case is the one AI-1 or the clean run wrote before execution. No expected result was changed after a run.
- Where a case referred to fixture values that did not fit the accounts used (for example "Unit 4" when the account's second address line was "Unit 7"), the account's own value was used. Each adaptation is listed in the notes.
- Each failed case was re-run once, as required by the Test Plan.
- Only fictional data was used. The accounts created in the recorded runs are team2-prefixed `@example.com` addresses. Passwords are kept out of this file and out of the screenshots.
- API results show the HTTP status and the JSON `responseCode` separately. The site returns HTTP 200 for every response; the outcome is in `responseCode`.

## Execution record

| # | Case | Source | Date | Time | Channel | Result | Actual result and notes |
|---|---|---|---|---|---|---|---|
| 1 | AI-F1-02 | AI-1 | 2026-12-23 | 17:11–17:12 | UI | **Pass** | Name Team2 Lake with the existing email team2.bekir1@example.com: "Email Address already exist!", no second registration. Signing in as team2.bekir1 showed "Logged in as Kaan", the original name. An earlier attempt at 17:04 with team2.bekir3 ("Email Address already exist!") was abandoned because that account's password was not known, and is not counted. |
| 2 | AI-F1-03 | AI-1 | 2026-12-23 | 17:16–17:17 | UI | **Pass** | team2.river.1@example.com with Last name blank: the browser showed "Lütfen bu alanı doldurun." ("Please fill out this field.") and the form stayed open. After the last name was filled, ACCOUNT CREATED! was shown. |
| 3 | AI-F1-04 | AI-1 | 2026-12-23 | 17:18–17:20 | UI + API | **Pass** | team2.river.2@example.com with date of birth 29 / February / 2004: account created. API 14 returned birth_day 29, birth_month 2, birth_year 2004, so no date shift. The other form fields were filled with arbitrary fictional values and both opt-in boxes were ticked; these do not affect the expected result. |
| 4 | AI-F2-02 | AI-1 | 2026-12-23 | 23:07 | UI | **Pass** | team2.bekir1 with WrongPass!1: "Your email or password is incorrect!", still signed out. With the correct password: "Logged in as Kaan". |
| 5 | AI-F2-03 | AI-1 | 2026-12-23 | 16:25 | UI | **Pass** | Signed in in two tabs, logged out in tab one, reloaded tab two: both tabs showed Signup / Login and no signed-in name. This matches Sıla's EXP-F2 session of 16 December 2026. |
| 6 | AI-F3-02 | AI-1 | 2026-12-23 | — | UI | **Pass** | Quantities 2 and 3 were used instead of 1 and 2. The case allows recalculated values; each line total and the order total (Rs. 2200) matched the recalculation. |
| 7 | AI-API-14 | AI-1 | 2026-12-23 | 16:48 | API | **Pass** | Three consecutive GET getUserDetailByEmail calls (A, B, A) each returned responseCode 200 and the requested user. The two names were "kaan" and "Kaan", which differ only in letter case, so the users were told apart by `id` and `address1`. |
| 8 | CLN-API-014-003 | Clean run | 2026-12-23 | 23:10 | API | **Pass** | GET getUserDetailByEmail without the email parameter: HTTP 200, responseCode 400, "Bad request, email parameter is missing in GET request." No user data was returned. |
| 9 | CLN-API-012-002 | Clean run | 2026-12-23 | 23:14–23:15 | API | **Pass** | DELETE deleteAccount for team2.river.1 with WrongPass!1: HTTP 200, responseCode 404, "Account not found!". A follow-up GET returned responseCode 200 and the unchanged account (id 3455558, name Team2, address1 12 Test Way, address2 Unit 4). Deletion failed and the account remained, as expected. The message is misleading: the account exists, only the password is wrong (see observations). |
| 10 | AI-API-12 | AI-1 | 2026-12-24 | 00:18–00:21 | API | **Pass** | Precondition: POST verifyLogin for team2.river.1 returned 200, "User exists!". DELETE deleteAccount with the correct password: 200, "Account deleted!". POST verifyLogin again: 404, "User not found!". |
| 11 | AI-API-11 | AI-1 | 2026-12-24 | 00:24–00:25 | API | **Pass** | POST createAccount with all 17 fields for team2.forest.1@example.com (name Team2 Forest): 201, "User created!". GET getUserDetailByEmail: 200, id 3457447, name and email match. A new profile was used because P's address had already been used. API 14 returned 15 fields: no password (expected) and no mobile_number. Checkout in run 15 shows the mobile number, so it is stored. |
| 12 | AI-API-13 | AI-1 | 2026-12-24 | 00:27 | API | **Pass** | PUT updateAccount for team2.forest.1 with address1 changed from 21 Test Way to 55 Test Way: 200, "User updated!". GET: address1 55 Test Way, address2 Unit 7, other fields unchanged. The case expects line two to stay "Unit 4"; this account's line two is "Unit 7", and it stayed "Unit 7". |
| 13 | CLN-F1-003 | Clean run | 2026-12-24 | 00:28–00:31 | UI | **Fail** | New User Signup with name Team2 River and five malformed addresses. Rejected by the browser, signup did not proceed: `alex.example.com` ("@" missing), `alex@` (part after "@" missing), `@example.com` (part before "@" missing), `alex@@example.com` ("@" not allowed after "@"). **Accepted:** `alex@example` opened the ENTER ACCOUNT INFORMATION page (/signup) with that email filled in. The form was not submitted, so no account was created. |
| 14 | CLN-F1-003 | Re-run of #13 | 2026-12-24 | 00:31 | UI | **Fail** | `alex@example` was accepted again and the ENTER ACCOUNT INFORMATION page opened. Failure confirmed. The form was not submitted. |
| 15 | CLN-F2-005 | Clean run | 2026-12-24 | 01:37–01:39 | UI | **Pass** | Login form with password WrongPass!1 and the four addresses `invalidemail`, `user@`, `@example.com`, `user@@example.com`: the browser blocked each submission with a format message and no sign-in happened. Two mistyped attempts (`user@ yaz`, `user@yaz`) are not part of the test data and are not counted. The red "Your email or password is incorrect!" text visible in the later screenshots was left over from the `user@yaz` attempt. |
| 16 | AI-F3-01 | AI-1 | 2026-12-24 | 01:41–01:42 | API + UI | **Pass** | PUT updateAccount for team2.forest.1 with address1 44 Test Way: 200, "User updated!". Signed in through the UI ("Logged in as Team2 Forest"), added one product and opened Checkout. Delivery and billing addresses both show 44 Test Way and Unit 7; the previous street, 55 Test Way, appears in neither. No order was placed. The case's "12 Test Way" and "Unit 4" are replaced by this account's previous street and line two. |

Times are read from the clock visible in each run's screenshot. A dash means no clock is visible in the screenshots of that run; the date comes from the Hours record.

### Extra runs (outside the 15)

| Case | Date | Result | Notes |
|---|---|---|---|
| AI-F1-01 | 2026-12-23 17:02 | **Pass** | team2.bekir3@example.com registered with both opt-in boxes cleared; ACCOUNT CREATED! was shown. Duplicate of a manual case; run before the scope decision. |
| AI-F2-04 | 2026-12-23 17:22 | **Pass** | Guest with Men Tshirt in the cart: Proceed To Checkout showed the Register / Login prompt and the link opened the Signup / Login page. No order was placed. Duplicate of a manual case; run before the scope decision. |

## About the failure

The signup email field relies on the browser's built-in email check. That check allows an address without a dot in the domain, such as `alex@example`, because such addresses are syntactically allowed. The site adds no stricter check, so it starts a registration for an address that cannot exist on the public internet. The clean run listed this address as invalid and expected registration not to proceed, so the result is a Fail against the expected result written before execution.

Test lead decision (24 December 2026): kept as an AI-found observation, not a defect. The address is syntactically valid, no documented rule forbids it, and account creation was not completed. The result stays Fail against the expected result written before execution.

## Other observations

- **Misleading error message (API 12).** A wrong password on deleteAccount returns "Account not found!" although the account exists (run 9).
- **API 14 omits mobile_number.** The field is stored (it is shown at Checkout) but not returned by getUserDetailByEmail (runs 11 and 16).
- **HTTP status.** Every API response, including errors, is HTTP 200; the outcome is only in the body's `responseCode`. This was already recorded in Phase 2.
- **Browser language.** Required-field and email-format messages come from the browser and appear in Turkish because of the browser locale. They are quoted as shown.

## Test data and cleanup

| Account | Created in | Deleted |
|---|---|---|
| team2.river.1@example.com | AI-F1-03 | AI-API-12 (API, 2026-12-24 00:21) |
| team2.river.2@example.com | AI-F1-04 | UI Delete Account, 2026-12-24 01:44 |
| team2.forest.1@example.com | AI-API-11 | UI Delete Account, 2026-12-24 01:42 |
| team2.bekir3@example.com | AI-F1-01 | **Not deleted.** The password was not recorded and sign-in failed, so the account cannot be deleted. It holds only fictional data. |

team2.bekir1 is a team account and was kept. User A in AI-API-14 was a test account with a real-domain address, created outside the recorded runs. Its creation time was not recorded; the account id suggests 23 December 2026. The address is masked in both screenshots. The account could not be deleted because its password was not recorded. It holds only fictional data.

## Evidence

Screenshots are in `evidence/final/ai/`, named by run number and case ID, for example `13_CLN-F1-003_4.png` for the fourth address of run 13. Extra runs start with X and cleanup screens with C. Passwords are not visible in any screenshot.
