# SENG303 Capstone — Team 2 — Automation Exercise

Software testing capstone for SENG303 (Fall 2026), Path A. We test the hosted practice store
[Automation Exercise](https://automationexercise.com) through its web UI and its public REST API.

## Scope

Agreed with Team 8 on December 6, 2026. Team 2 tests:

| Feature | In scope |
| --- | --- |
| F1 Registration and account details | Signup form, existing email, account details |
| F2 Login and logout | Valid and invalid login, logout, guest Register/Login prompt |
| F3 Checkout and payment | Everything after "Proceed To Checkout" |
| API | API 7–14 (verifyLogin, createAccount, deleteAccount, updateAccount, getUserDetailByEmail) |

Product search, cart operations and API 1–6 belong to Team 8.

## Repository layout

| Folder | Contents |
| --- | --- |
| `docs/` | Test plan (v1.2, with version history), test design (original and v1.1), test data, Phase 2 test summary report, AI-assisted testing documents (AI-1 to AI-3) |
| `test-cases/` | Frozen Manual Suite v1.0 (`manual-suite-v1.0` tag), updated Manual Suite v1.1 (`CR-01`, `CR-02` change list), and `Phase2_Test_Cases_and_Execution_Log_Final.xlsx` |
| `api/` | Postman collection, environment template and run report for API 7–14 |
| `automation/` | Playwright suite (22 cases). Delivery report: `evidence/final/playwright` |
| `evidence/` | `phase1-checks/` (checks before Phase 2), `phase2/` (Phase 2 runs and exploratory sessions), `final/` (Playwright report, API run, AI cases, manual runs 121–123) |

The working copy of the test cases and the execution log is a shared spreadsheet (link shared with the team only).
Manual Suite v1.0 is frozen with the git tag `manual-suite-v1.0` and is not changed after execution starts. Accepted change requests (`CR-01` and `CR-02`) are recorded in Manual Suite v1.1.

## Defects

Defects are tracked in [GitHub Issues](../../issues) with the **Defect report** form.

- **Phase 2 & Final Totals:** 19 issues total — 18 from Phase 2 (`#6–#23`: 17 Confirmed, 1 Rejected) and 1 post-Phase 2 exploratory defect (`#50` / `DEF-050`, Confirmed, Average, F1/R2).
- **Defect ID:** DEF + issue number (issue #7 is DEF-007). The Execution log uses this ID.
- **Title:** one sentence that shows the effect on the user, e.g. "Order is placed when the card number is abcd".
- **Labels:** one severity (`Critical`, `High`, `Average`, `Low`), one feature (`F1`, `F2`, `F3`, `API`) and one status.

| Status | When |
| --- | --- |
| `New` | Set by the form when the issue is opened |
| `Confirmed` | The case was re-run once and failed again, and another team member read the report and commented "Reviewed" |
| `Rejected` | Duplicate, works as designed, or a mistake in the test. The reason is written in a comment |
| `Closed` | Final state: the report is complete and kept as evidence (nobody fixes a third-party site) |

## Rules for this public repository

- Only fake test data. Test accounts use the `team2` prefix and are deleted after use.
- No passwords, tokens or personal data in files, screenshots or issues.

## Team

| Component | Lead | Support |
| --- | --- | --- |
| Test leader | Ahmet Alp Keleş | — |
| Test Plan | Yağız Yalçınöz | Ahmet Alp Keleş |
| Manual Test Cases | Sıla Yıldız | İrem Ozan |
| Automated Suite | Ahmet Alp Keleş | Yağız Yalçınöz |
| API Suite | İrem Ozan | Bekir Kaan Çalışkan |
| AI-Assisted Testing | Bekir Kaan Çalışkan | Rasül Hakan Fidan |
| Report and Video | Rasül Hakan Fidan | Sıla Yıldız |
