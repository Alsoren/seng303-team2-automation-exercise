# AI experiment: round 1 generation record

SENG303 · Team 2 · Automation Exercise · Task B2
Owner: Bekir Kaan Çalışkan

| Item | Value |
|---|---|
| Date | 1 January 2027 |
| Tool and model | ChatGPT desktop app, GPT-6.2, effort level "Orta" (Medium) |
| Chat | New temporary chat with no earlier messages, personalization turned off |
| Prompts sent | 1, with no follow-up |
| Generation time | 7 min 15 s, stopwatch. The timer was started late, so about 5 s was added |
| Output | 20 manual cases (R1-C01 to R1-C20), 3 Playwright tests (R1-P1 to R1-P3), 5 Postman checks (R1-A1 to R1-A5) |
| Raw output | [AI-Round-1-Raw-Output.md](AI-Round-1-Raw-Output.md), not edited |
| Execution status at generation | Not run |

## What the AI was given

The prompt contains the site link, the feature definitions from Test Plan v1.2 Section 3 and the API list. The API codes and messages come from the plan's table, which the team checked against the site's API list page on 5 and 7 December 2026. The parameter names for API 11 and 13 come from the pilot round.

The plan's sentence about every response returning HTTP 200 was left out because it is a test finding. The test techniques in the plan were left out as well.

Claude drafted the prompt. Bekir sent it unchanged.

## Prompt

```text
Act as a software QA engineer. Write tests for the practice website https://automationexercise.com.

Features in scope:
- F1 Registration and account details: signup form (11 required fields, title, date of birth, country), registering with an existing email, account details shown after signup and at checkout.
- F2 Login and logout: login with valid and invalid credentials, logout, and the Register/Login prompt shown to guests after "Proceed To Checkout".
- F3 Checkout and payment: everything after "Proceed To Checkout": address review, order comment, payment form (5 fields), order confirmation. Adding items to the cart is only a precondition.

Public API list (APIs in scope, documented response codes and messages):
- API 7: POST /api/verifyLogin with email and password. 200, "User exists!"
- API 8: POST /api/verifyLogin without email. 400, "Bad request, email or password parameter is missing in POST request."
- API 9: DELETE /api/verifyLogin. 405, "This request method is not supported."
- API 10: POST /api/verifyLogin with invalid credentials. 404, "User not found!"
- API 11: POST /api/createAccount with name, email, password, title, birth_date, birth_month, birth_year, firstname, lastname, company, address1, address2, country, zipcode, state, city, mobile_number. 201, "User created!"
- API 12: DELETE /api/deleteAccount with email and password. 200, "Account deleted!"
- API 13: PUT /api/updateAccount with the same parameters as API 11. 200, "User updated!"
- API 14: GET /api/getUserDetailByEmail with email. 200, user detail.

Produce exactly:
1. 20 manual test cases (R1-C01 to R1-C20) covering F1, F2, F3 and the APIs. For each: ID, feature, title, preconditions, test data, steps, expected result, priority.
2. 3 Playwright tests in TypeScript (R1-P1 to R1-P3), complete and runnable.
3. 5 Postman checks (R1-A1 to R1-A5). For each: method, URL, body or query parameters, and the pm.test script.

Rules:
- Use only fictional data and @example.com email addresses.
- Product search, cart operations and APIs 1-6 are out of scope.
- Do not search the web for existing test cases or projects about this site.
- State any assumptions. Do not claim that any test has been run.
```
