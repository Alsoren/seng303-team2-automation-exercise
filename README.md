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
| `docs/` | Test plan and test summary report |
| `test-cases/` | Manual test cases and the execution log |
| `api/` | Postman collection for API 7–14 |
| `automation/` | Playwright suite (after Phase 2) |
| `evidence/` | Screenshots not attached to an issue (e.g. Dec 5 and Dec 7 checks) |

## Defects

Defects are tracked in [GitHub Issues](../../issues) with the **Defect report** template.
Every issue carries one label of each kind:

- **Severity:** `Critical`, `High`, `Average`, `Low`
- **Feature:** `F1`, `F2`, `F3`, `API`
- **Status:** `reported`, `rejected`, `deferred`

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
