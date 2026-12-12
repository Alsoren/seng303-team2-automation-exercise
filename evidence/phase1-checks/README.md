# Phase 1 live-site checks (December 7, 2026)

Masked screenshots from the checks the team made on the live site while writing the Phase 1 test plan.
They support the observations in the plan (Sections 2, 5, 6 and the risk register in Section 13).

**These are not Phase 2 execution evidence.** Phase 2 results come from running the frozen
Manual Suite v1.0; every failure there gets a new screenshot in its GitHub issue.

- Emails and passwords are masked. `non123@example.com` is an invented address that was never registered.
- Test account names, addresses and card data are fake (`team2` prefix).
- All screenshots were taken on December 7, 2026 (the re-verification run; the first observations were on December 5).
- The footer screenshot was cropped on the right to remove an operating-system watermark; nothing else was edited.

## UI (`ui/`)

| File | What it shows | Plan reference |
| --- | --- | --- |
| `2026-12-07_payment-invalid-card-data-entered.png` | Payment form filled with card number "abcd", CVC 12345, expiry 14 / 2020 | R1, Section 5 (F3 payment form) |
| `2026-12-07_payment-order-placed-with-invalid-card.png` | "ORDER PLACED!" page after submitting that form | R1 |
| `2026-12-07_signup-mobile-abdx-zipcode-21-chars.png` | Signup form with Mobile Number "abdx" and the 21-character Zipcode "abc123def456ghi789jkl" | R2, Section 5 (F1 EP, BVA) |
| `2026-12-07_signup-account-created.png` | "ACCOUNT CREATED!" page after that signup | R2 |
| `2026-12-07_checkout-addresses-show-invalid-data.png` | Checkout page: delivery and billing addresses both show "abdx" and the 21-character zipcode | R2, R6, Section 5 (F3 address review) |
| `2026-12-07_signup-form-fields.png` | Signup form fields (title, date of birth, address, country, zipcode, mobile) | Section 3 (F1) |
| `2026-12-07_signup-dob-february-offers-day-31.png` | Date-of-birth day list offers days up to 31 while February is selected | R9, Section 5 (F1 decision table) |
| `2026-12-07_footer-no-version-number.png` | Footer shows only "Copyright © 2021", no version number | Section 2 (test items) |

## API (`api/`)

All Postman requests were sent as form-data to `https://automationexercise.com/api/verifyLogin`.

| File | Request | Response | Plan reference |
| --- | --- | --- | --- |
| `2026-12-07_api07-verifylogin-valid.png` | POST, email + password of a team2 test account | HTTP 200, responseCode 200, "User exists!" | API 7 |
| `2026-12-07_api08-verifylogin-missing-email.png` | POST, password only | HTTP 200, responseCode 400, "Bad request, email or password parameter is missing in POST request." | API 8, R3 |
| `2026-12-07_api09-verifylogin-delete.png` | DELETE | HTTP 200, responseCode 405, "This request method is not supported." | API 9, R3 |
| `2026-12-07_api09-response-headers.png` | Headers of the DELETE response above (same size, 856 B) | `Content-Type: text/html; charset=utf-8`, `Allow: POST, PUT, GET, OPTIONS, DELETE`, Date Mon, 07 Dec 2026 11:29:26 GMT | R3, Section 6 (header findings) |
| `2026-12-07_api10-verifylogin-unknown-user.png` | POST, email `non123@example.com` + a password | HTTP 200, responseCode 404, "User not found!" | API 10, R3 |
| `2026-12-07_api-list-page-api07-10.png` | The site's API list page, API 7–10 | Documented codes and messages | Section 3 (test oracle) |
| `2026-12-07_api-list-page-api11-14.png` | The site's API list page, API 11–14 | Documented codes and messages | Section 3 (test oracle) |

API 11–14 were checked only on the API list page in Phase 1; they are run for the first time in Phase 2.
