# AI-2 · Comparison with Manual Suite v1.0

SENG303 · Team 2 · Automation Exercise · 22 December 2026  
Prepared by Bekir Kaan Çalışkan with OpenAI ChatGPT (GPT-6) · Classifications checked by the test lead in PR #47

**Three of 20 proposals introduce a new test objective.** Eight extend existing checks and nine repeat coverage. No proposal was clearly invalid at design review. None of the 20 had been run when this comparison was made; execution results are recorded in AI-3. These counts measure proposals, not defects or a percentage increase in product coverage. One of the three, AI-F3-02, is new only relative to Manual Suite v1.0: the team had already proposed the same check in [AI-Idea-Check](AI-Idea-Check.md).

## How the comparison was made

- **Tool:** OpenAI ChatGPT (GPT-6) proposed each label, the manual references and the review notes from AI-1 and the frozen workbook.
- **Own check:** Bekir Kaan Çalışkan opened the cited manual cases in Manual Suite v1.0 for about half of the 20 proposals and confirmed their labels. The remaining labels were not checked individually by him.
- **Peer review:** Ahmet Alp Keleş (test lead) checked all 20 classifications against Manual Suite v1.0 in the PR #47 review and confirmed the labels and totals.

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

## Independence check (clean run)

The reviewer asked whether the chat context shaped the 20 proposals. The same prompt was therefore run again in a clean, non-personalized temporary chat (see [AI-1](AI-1.md#clean-run-independence-check)). Each original AI ID was then looked up in the clean output.

| Result | Count | AI IDs | Clean-run cases |
|---|---:|---|---|
| Same objective | 6 | AI-F3-03, AI-F3-04, AI-API-07, AI-API-08, AI-API-09, AI-API-10 | TC-F3-004, TC-F3-005, TC-API-007-001, TC-API-008-001, TC-API-009-001, TC-API-010-001 |
| Related, but without the extra step | 8 | AI-F1-02, AI-F1-03, AI-F1-04, AI-F2-02, AI-F3-01, AI-API-11, AI-API-12, AI-API-13 | TC-F1-002, TC-F1-004, TC-F1-005, TC-F2-002, TC-F3-001, TC-API-011-001, TC-API-012-001, TC-API-013-001 |
| Not proposed | 6 | AI-F1-01, AI-F2-01, AI-F2-03, AI-F2-04, AI-F3-02, AI-API-14 | — |

- The clean run reproduced the documented checks, mostly the API 7–10 responses and the payment field rules. It also read data back in places (TC-API-011-002, TC-API-013-001). What it did not reproduce were the specific extra steps of the eight related cases: signing in after a rejected signup (AI-F1-02), correcting the same form after an error (AI-F1-03, AI-F2-02), reading the birth date back through API 14 (AI-F1-04), an API 13 update before checkout (AI-F3-01), comparing the returned email after API 11 (AI-API-11), API 7 after deletion (AI-API-12) and the untouched second address line (AI-API-13).
- **None of the three new-coverage proposals (AI-F2-03, AI-F3-02, AI-API-14) appeared in the clean run.** The clean run even lists cart quantity and price calculations as out of scope. These three should therefore not be presented as independent AI discoveries.
- The clean run also proposed checks the original set did not. They are compared with the manual suite below.
- This check was prepared with Claude (Anthropic) and reviewed by Bekir Kaan Çalışkan. It compares test objectives, not wording, so borderline matches remain open to peer review.

### Clean-run cases without an original counterpart

As requested in the review, the 17 clean-run cases that match none of the original 20 were compared with Manual Suite v1.0 using the same labels as above.

| Clean-run case | Title | Classification | Manual references | Note |
|---|---|---|---|---|
| TC-F1-001 | Successful registration | Duplicate | TC-REG-001 | Same flow and signed-in name. |
| TC-F1-003 | Email format on signup | **New coverage** | TC-REG-007 | The manual suite only leaves the email empty. Five malformed addresses are not tested. |
| TC-F1-006 | Registration with title Mrs | Partial overlap | TC-REG-001, TC-API-001 | The UI cases use Mr and the API case uses Miss. Only the UI title value changes. |
| TC-F2-001 | Valid login | Duplicate | TC-LOGIN-001 | Same outcome. |
| TC-F2-003 | Unregistered email | Duplicate | TC-LOGIN-003 | Same input class and message. |
| TC-F2-004 | Empty credentials | Duplicate | TC-LOGIN-010, TC-LOGIN-011 | The both-empty variant stops at the first required field, as in TC-LOGIN-010. |
| TC-F2-005 | Email format on login | **New coverage** | TC-LOGIN-010 | No manual case enters a malformed email on the login form. |
| TC-F2-006 | Logout | Duplicate | TC-LOGIN-005 | Same session check. |
| TC-F3-002 | Order with valid payment | Duplicate | TC-CHK-001, TC-CHK-024 | Same valid card and a normal comment. |
| TC-F3-003 | Order without a comment | Duplicate | TC-CHK-023 | Same empty comment. |
| TC-API-008-002 | Password key missing | Duplicate | TC-API-104 | Same request and message. |
| TC-API-011-002 | Existing email through API 11 | Duplicate | TC-API-002 | Same duplicate registration. |
| TC-API-012-002 | Delete with a wrong password | **New coverage** | TC-API-011 | The manual suite only deletes with the correct password. |
| TC-API-013-002 | Update an unknown email | Duplicate | TC-API-010 | Same unregistered email. |
| TC-API-014-001 | Retrieve a registered profile | Duplicate | TC-API-004 | Same read-back. |
| TC-API-014-002 | Unknown email in API 14 | Duplicate | TC-API-005 | Same 404 case. |
| TC-API-014-003 | API 14 without the email key | **New coverage** | TC-API-005 | No manual case omits the query parameter. |

**Result:** 12 duplicates, 1 partial overlap and 4 new coverage. The four new cases are executed in AI-3 as CLN-F1-003, CLN-F2-005, CLN-API-012-002 and CLN-API-014-003. AI-3 therefore executes 15 cases: the 11 original proposals that are not duplicates and these 4. The 9 duplicates are not executed again. AI-F1-01 and AI-F2-04 were already run before this decision and are reported as extra runs.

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
| AI-F2-03 | New coverage | TC-LOGIN-005 | The manual case checks a guest prompt in the current tab. The AI checks another already open tab after logout and refresh in the same browser profile. Sıla Yıldız already tried this in the EXP-F2 exploratory session on 16 December 2026: after logging out in one tab, opening /view_cart in a second tab showed Signup / Login (session notes in the Exploratory sheet of the Phase 2 workbook). The proposal is therefore new only relative to the scripted cases. |
| AI-F2-04 | Duplicate | TC-LOGIN-006, TC-LOGIN-007 | The two manual cases already cover both the guest prompt and its link to Signup / Login. |

## Checkout and payment

| AI ID | Classification | Manual references | Reason and review notes |
|---|---|---|---|
| AI-F3-01 | Partial overlap | TC-CHK-021, TC-CHK-022, TC-CHK-020 | Both checkout addresses are already checked after an API update. The AI explicitly checks preservation of line two and removal of the old street in both panels. |
| AI-F3-02 | New coverage | TC-CHK-028 | The manual return flow checks one item at quantity one. The AI tests multiplication and addition across two lines with unequal quantities. **Not a new idea:** the same order (1 × Rs. 500 and 2 × Rs. 400, total Rs. 1,300) is TC01 in [AI-Idea-Check](AI-Idea-Check.md) (17 December 2026). The generating chat contained earlier project discussions, so this proposal is not treated as an independent idea. |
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

Keep the original AI-1 and frozen workbook unchanged. Record observations and evidence in AI-3. The test lead confirmed the classifications in the PR #47 review.
