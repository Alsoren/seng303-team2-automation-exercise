# Official Playwright runs, 31 December 2026

Reports of the official runs for the final submission. All runs used commit `db98743` on `main`, Playwright 1.66.1,
Chrome 159.0.8154.113 and Windows 11, against the live site https://automationexercise.com. Executed by Ahmet Alp Keleş.

| Run | Time | Pack | Passed | Failed | Report folder |
| --- | --- | --- | ---: | ---: | --- |
| 30 | 12:26 | Passing pack, 1 of 3 in a row | 8 | 0 | `passing_2026-12-31_12-26-34` |
| 31 | 12:28 | Passing pack, 2 of 3 in a row | 8 | 0 | `passing_2026-12-31_12-28-20` |
| 32 | 12:29 | Passing pack, 3 of 3 in a row | 8 | 0 | `passing_2026-12-31_12-29-47` |
| 34 | 12:45 | Known-defect pack | 0 | 14 | `known-defects_2026-12-31_12-45-32` |
| 35 | 12:52 | Deliberate failure | 0 | 1 | `deliberate-failure_2026-12-31_12-52-13` |

Run numbers are those of the Final runs log. Times are Istanbul time.

## What the reports show
- **Passing pack:** the 8 cases without an open defect passed three times in a row, without retries.
- **Known-defect pack:** all 14 failures come from open defects of the site. In TC-REG-002 and TC-REG-004 the site
  created the account with invalid data. In the 12 payment cases it accepted invalid card data and opened
  `/payment_done/500`. Tests that ended on the same page share one screenshot file.
- **Deliberate failure:** TC-CHK-001 with one expected value changed on purpose. The test expects "Order Shipped!" and the
  site shows "Order Placed!". It is not a defect of the site. The report includes a screenshot and a trace.

Run 33, an earlier attempt of the known-defect pack, is not included. It was not valid because the "heavy load (queue full)"
page of the site stopped TC-CHK-032 (risk R12). The Final runs log keeps it.

## Open a report
From the `automation` folder, after `npm install`:
```
npx playwright show-report ../evidence/final/playwright/2026-12-31/<report folder>
```
The passing and known-defect reports also open with a double click on `index.html`. The trace needs the command above.

## Data in the reports
Only fake data. Each test created its own account and deleted it afterwards. The trace of the deliberate failure contains
the throwaway password of one deleted account. The shared team password is not used in these runs.
