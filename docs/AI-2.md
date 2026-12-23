# AI-2 · Comparison with Manual Suite v1.0

SENG303 · Team 2 · Automation Exercise · 22 December 2026  
Prepared for Bekir Kaan Çalışkan · AI-assisted desk review · Peer review pending

**Three of 20 proposals introduce a new test objective.** Eight extend existing checks and nine repeat coverage. No proposal was clearly invalid at design review. All 20 remain **Not Run**. These counts measure proposals, not defects or a percentage increase in product coverage.

## Comparison basis

- [AI-1](AI-1.md) contains the original 20 proposals. Earlier project discussions and the test plan were visible during generation, so this comparison cannot establish independent discovery.
- [Manual Suite v1.0](https://github.com/Alsoren/seng303-team2-automation-exercise/blob/8d25a59449dd0561cddba0182beb9c5e07007048/test-cases/Manual_Suite_v1.0.xlsx) comes from the tag `manual-suite-v1.0`. The baseline is the 84 unique IDs in **Test cases**. Execution history and exploratory charters are outside this comparison.
- [Test Plan v1.2](https://github.com/Alsoren/seng303-team2-automation-exercise/blob/main/docs/Test_Plan_v1.2.pdf) supplies the scope and expected API behavior. HTTP status and JSON responseCode are separate observations.

Each AI ID receives one label. Compare the starting state, input class, action sequence and expected result. **Duplicate** means the manual suite already tests the objective, possibly across multiple cases. **Partial overlap** adds an assertion or recovery step to a covered objective. **New coverage** introduces a distinct condition that requires a different setup or sequence. **Invalid** means the test cannot be applied as stated or falls outside scope. For new coverage, the manual IDs identify the nearest related cases.

| Area | Manual | AI | Duplicate | Partial overlap | New coverage | Invalid |
|---|---:|---:|---:|---:|---:|---:|
| F1 | 25 | 4 | 1 | 3 | 0 | 0 |
| F2 | 11 | 4 | 2 | 1 | 1 | 0 |
| F3 | 32 | 4 | 2 | 1 | 1 | 0 |
| API | 16 | 8 | 4 | 3 | 1 | 0 |
| Total | 84 | 20 | 9 | 8 | 3 | 0 |

## What to validate first in AI-3

1. **AI-F2-03** — Capture both tabs before logout, then refresh the second tab and capture its navigation. A stale page before refresh alone does not establish a failure.
2. **AI-F3-02** — Start at checkout with two prepared lines. Record actual unit prices and quantities before checking each subtotal and the sum. The example total of Rs. 1300 applies only to the stated prices.
3. **AI-API-14** — Use two disposable team2 accounts. Record three separate reads in A → B → A order. The manual API-004 expectation supports checking name and address1. Keep credentials out of evidence.

## Registration

| AI ID | Classification | Manual references | Reason and review notes |
|---|---|---|---|
| AI-F1-01 | Duplicate | TC-REG-001 | The same successful signup and signed-in name are checked. Clearing both optional boxes makes the setup explicit. Neither test checks saved consent. |
| AI-F1-02 | Partial overlap | TC-REG-016, TC-LOGIN-001 | The manual duplicate-email case ends at rejection. Sign in immediately afterwards to confirm that the attempted replacement name did not overwrite A. |
| AI-F1-03 | Partial overlap | TC-REG-010, TC-REG-001 | The manual cases cover the block and successful registration separately. The AI retries on the same form after correcting only Last name. |
| AI-F1-04 | Partial overlap | TC-REG-020, TC-API-004 | Both 2000 and 2004 are leap years. The extra check is whether the UI date survives storage and API retrieval. Confirm that API 14 exposes the birth fields first. |

## Login and logout

| AI ID | Classification | Manual references | Reason and review notes |
|---|---|---|---|
| AI-F2-01 | Duplicate | TC-LOGIN-004, TC-API-001 | The manual login already depends on successful API registration and checks the displayed account. The AI makes setup explicit. |
| AI-F2-02 | Partial overlap | TC-LOGIN-002, TC-LOGIN-001 | The manual cases test each outcome separately. The AI checks whether the same login form recovers after a failed attempt. |
| AI-F2-03 | New coverage | TC-LOGIN-005 | The manual case checks a guest prompt in the current tab. The AI checks another already open tab after logout and refresh in the same browser profile. |
| AI-F2-04 | Duplicate | TC-LOGIN-006, TC-LOGIN-007 | The two manual cases already cover both the guest prompt and its link to Signup / Login. |

## Checkout and payment

| AI ID | Classification | Manual references | Reason and review notes |
|---|---|---|---|
| AI-F3-01 | Partial overlap | TC-CHK-021, TC-CHK-020 | Both checkout addresses are already checked after an API update. The AI explicitly checks preservation of line two and removal of the old street in both panels. |
| AI-F3-02 | New coverage | TC-CHK-028 | The manual return flow checks one item at quantity one. The AI tests multiplication and addition across two lines with unequal quantities. |
| AI-F3-03 | Duplicate | TC-CHK-006 | Both leave only the cardholder name empty and require submission to be blocked without an order. |
| AI-F3-04 | Duplicate | TC-CHK-013, TC-CHK-014 | The manual suite already accepts month 12 and rejects 13 in separate cases. Keep both results separate during execution. The plan supports assumption A1. |

## API 7–14

| AI ID | Classification | Manual references | Reason and review notes |
|---|---|---|---|
| AI-API-07 | Duplicate | TC-API-101 | Same valid credentials, responseCode 200 and user-exists message. |
| AI-API-08 | Duplicate | TC-API-006 | Both omit the email key and expect the same 400 message. TC-API-104 omits the password instead. |
| AI-API-09 | Duplicate | TC-API-007 | Same unsupported DELETE method and 405 expectation. The AI uses an empty body and only records Allow. Retain the stronger manual check that Allow excludes DELETE. |
| AI-API-10 | Duplicate | TC-API-103 | Both use an unregistered email and expect 404. TC-API-102 uses a registered email with a wrong password. |
| AI-API-11 | Partial overlap | TC-API-001, TC-API-004 | The manual chain already creates and reads the account. Its listed assertions include name but omit a direct comparison of the returned email. Confirm that field is exposed. |
| AI-API-12 | Partial overlap | TC-API-011, TC-API-103 | The manual deletion check queries API 14. The AI checks login rejection for that same deleted identity via API 7–10. A never-registered address covers a different history. |
| AI-API-13 | Partial overlap | TC-API-008 | The manual read-back checks the changed first line. The AI also checks that the untouched second line survives the update. |
| AI-API-14 | New coverage | TC-API-004 | The manual read checks one profile. Alternating A, B and A tests whether successive responses mix up two existing users. Compare the full name and street on all three reads. |

## Review before execution

For AI-F1-04, AI-API-11 and AI-API-13, verify which profile fields API 14 returns. If a required field is unavailable, record that assertion as unverified and document any change separately. Do not infer a storage defect from an omitted response field alone.

Keep the original AI-1 and frozen workbook unchanged. Record observations and evidence in AI-3. The proposed classifications remain open to peer review.
