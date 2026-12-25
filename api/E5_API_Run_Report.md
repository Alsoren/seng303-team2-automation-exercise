# E5 – API Suite Final Run Report

## Run details
- Date: 2026-12-25
- Tool: Postman
- Environment: Team 2 – local
- Iterations: 1
- Assertions: 39
- Passed: 33
- Failed: 6
- Errors: 0

## Findings
- TC-API-003: Account creation returned 201 with letters in the mobile number.
- TC-API-007: The Allow header included DELETE.
- TC-API-009: The API returned responseCode 200 when the city was missing.
- TC-API-012: Account creation returned 201 with letters in the zipcode.

## Helper checks
H1 and H3 returned responseCode 404 during the collection run. Their assertions failed. The cause requires further review.

## Evidence
- E5_runner_summary
- E5_failed_results_1
- E5_failed_results_2
