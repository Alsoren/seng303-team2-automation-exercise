# AI Idea Check | Checkout and Payment

**SENG303 · Team 2 · Phase 2**  /  Bekir Kaan Çalışkan  /  17 December 2026

**Recommendation** — Propose a multi-product checkout total check for v1.1. It has a clear expected result that a tester can verify before payment.

Gemini generated ten ideas. A ChatGPT-assisted comparison against the 32 F3 cases in the v1.0 Test cases sheet found **4 covered objectives, 5 partial overlaps and 1 conditional idea**. Each idea appears once. Case numbers below use the TC-CHK prefix. This review records design decisions only. No new tests were executed or added to v1.0.

| Gemini idea | Decision | Evidence and rationale |
|---|---|---|
| TC01 · Addresses and totals | Partial | 020 checks both addresses. 028 checks one item. Neither verifies totals across multiple products and quantities. |
| TC02 · Separate addresses | Conditional | 020–022 use one profile for both addresses. Defer until a supported way to set distinct addresses is confirmed. |
| TC03 · Blank comment | Covered | 023 takes an empty comment through payment and confirmation. |
| TC04 · Long comment | Partial | 025 specifies 1,100 characters despite its 1,000-character title. Gemini adds a layout check. No evidence establishes 1,000 as a maximum. |
| TC05 · Special characters | Partial | 026 covers special characters and harmless markup. It does not establish script safety. Keep the existing benign input. |
| TC06 · All fields blank | Partial | 005, 006, 010, 015 and 019 isolate required fields. An all-blank form adds a first-error check only. |
| TC07 · Invalid card and CVC | Covered | 002 and 009 isolate non-numeric input. Changing both fields together makes failures harder to diagnose. |
| TC08 · Month boundaries | Covered | 011–014 already test 00, 01, 12 and 13 individually. |
| TC09 · Expired card | Covered | 016 and 029 cover a previous year and the previous month. |
| TC10 · Refresh and Back | Partial | 001, 027 and 028 cover confirmation, cart clearing and navigation before submission. A repeated confirmation screen alone cannot prove a second order exists. |

## Proposed v1.1 case · Verify line totals and the order total

1. Use an approved Team 2 test account. Confirm the displayed unit prices match the sample below. If prices differ, record them and recalculate the expected totals before opening checkout.
2. Prepare exactly one Blue Top at Rs. 500 and two Men Tshirts at Rs. 400 each. Open **Proceed To Checkout**.
3. Compare each product, unit price, quantity and line total with the prepared order. Stop before payment.

**Expected result** — The two lines show Rs. 500 and Rs. 800. The order total is Rs. 1,300. A mismatch in any line fails the check even if the grand total is correct.
