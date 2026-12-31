# Official Playwright runs, 31 December 2026

Reports of the official runs for the final submission. All runs used commit `db98743` on `main`, Playwright 1.66.1
and Windows 11, with Chrome 159.0.8154.113 or Firefox 162.0.1, against the live site https://automationexercise.com. Executed by Ahmet Alp Keleş.

| Run | Time | Browser | Pack | Passed | Failed | Report folder |
| --- | --- | --- | --- | ---: | ---: | --- |
| 30 | 12:26 | Chrome | Passing pack, 1 of 3 in a row | 8 | 0 | `passing_2026-12-31_12-26-34` |
| 31 | 12:28 | Chrome | Passing pack, 2 of 3 in a row | 8 | 0 | `passing_2026-12-31_12-28-20` |
| 32 | 12:29 | Chrome | Passing pack, 3 of 3 in a row | 8 | 0 | `passing_2026-12-31_12-29-47` |
| 34 | 12:45 | Chrome | Known-defect pack | 0 | 14 | `known-defects_2026-12-31_12-45-32` |
| 35 | 12:52 | Chrome | Deliberate failure | 0 | 1 | `deliberate-failure_2026-12-31_12-52-13` |
| 36 | 12:54 | Firefox | All 22 cases | 8 | 14 | `firefox-22-cases_2026-12-31_12-54-48` |

Run numbers are those of the Final runs log. Times are Istanbul time.

## What the reports show
- **Passing pack:** the 8 cases without an open defect passed three times in a row, without retries.
- **Known-defect pack:** all 14 failures come from open defects of the site. In TC-REG-002 and TC-REG-004 the site
  created the account with invalid data. In the 12 payment cases it accepted invalid card data and opened
  `/payment_done/500`. Tests that ended on the same page share one screenshot file.
- **Deliberate failure:** TC-CHK-001 with one expected value changed on purpose. The test expects "Order Shipped!" and the
  site shows "Order Placed!". It is not a defect of the site. The report includes a screenshot and a trace.
- **Firefox, all 22 cases:** the same result as in Chrome. The 8 cases without an open defect passed, and the 14 failures
  match the known defects. TC-REG-002 and TC-REG-004 failed again on their automatic retry, which also recorded a trace.

Run 33, an earlier attempt of the known-defect pack, is not included. It was not valid because the "heavy load (queue full)"
page of the site stopped TC-CHK-032 (risk R12). The Final runs log keeps it.

## Open a report
From the `automation` folder, after `npm install`:
```
npx playwright show-report ../evidence/final/playwright/2026-12-31/<report folder>
```
All reports also open with a double click on `index.html`, but the traces need the command above.

## Data in the reports
Only fake data. Each test created its own account and deleted it afterwards. The traces in the deliberate
failure and Firefox reports contain throwaway passwords of deleted accounts. The shared team password is not used in these runs.
