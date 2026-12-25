# E5 – API Suite Final Run Report

## Run details
- Date: 2026-12-25
- Tool: Postman 12.42.3
- Run time: 15:33:54
- Run duration: 12.594 seconds
- Environment: Team 2 – local
- Iterations: 1
- Assertions: 39
- Passed: 33
- Failed: 6
- Errors: 0
  
## Findings
- TC-API-003 (DEF-007, #7): Account creation returned 201 with letters in the mobile number.
- TC-API-007 (DEF-016, #16): The Allow header included DELETE.
- TC-API-009 (DEF-006, #6): The API returned responseCode 200 when the city was missing.
- TC-API-012 (DEF-008, #8): Account creation returned 201 with letters in the zipcode.

## Helper checks
H1 and H3 failed because the accounts were created (DEF-007, DEF-008).

## Evidence
- evidence/final/api/E5_runner_summary.png
- evidence/final/api/E5_failed_results_1.png
- evidence/final/api/E5_failed_results_2.png
