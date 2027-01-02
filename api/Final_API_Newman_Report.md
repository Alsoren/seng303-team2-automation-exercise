# Final API Newman Report

## Run details
- Date: 2027-01-02
- Tool: Newman 6.2.3
- Environment: Team 2 local
- Iterations: 1 per run

## Results

| Run | Requests | Assertions | Passed | Failed |
|---|---:|---:|---:|---:|
| Passing cases | 29 | 71 | 71 | 0 |
| Known defects | 12 | 26 | 20 | 6 |
| Deliberate failure | 1 | 1 | 0 | 1 |

## Newman HTML reports
- [Passing cases](passing-reviewed.html)
- [Known defects](known-defects-reviewed.html)
- [Deliberate failure](deliberate-failure-reviewed.html)

## Findings
- TC-API-003: Alphabetic mobile numbers were accepted.
- TC-API-007: The Allow header included DELETE.
- TC-API-009: An update without city returned responseCode 200.
- TC-API-012: Alphabetic zipcodes were accepted.

The follow-up checks for TC-API-003 and TC-API-012 confirmed account creation.

## Retry
TC-API-013 initially returned HTTP 503. The subsequent run passed.

## Deliberate failure
The test expected responseCode 200 for an unknown email.
The API returned responseCode 404. Newman detected the intended failure.
The request is included in the Deliberate failure folder.
