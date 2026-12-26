# Final Playwright report (PW-5)

[PR #57](https://github.com/Alsoren/seng303-team2-automation-exercise/pull/57) contains the [HTML report](index.html) from one combined execution on 25 December 2026, 21:24–21:36 Istanbul time. The team tested commit `d3edb5b` with Playwright 1.66.1 on Ubuntu 24.04.5 LTS (WSL).

| Final runs entry | Browser | Passed | Failed | Flaky | Skipped | Valid |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| 12 | Chrome 159.0.8154.112 | 8 | 14 | 0 | 0 | No |
| 13 | Firefox 162.0.1 | 8 | 14 | 0 | 0 | Yes |

The 22 cases ran in both browsers, yielding 44 results. Playwright recorded 16 passes and 28 failures.

## Interpreting the failures

Of the 28 failed executions, 27 reproduced known defects. Both browsers accepted letters in mobile numbers and ZIP codes (TC-REG-002 and TC-REG-004), accounting for four failures. In 23 of 24 negative payment tests, the site reached `/payment_done/500` (11 in Chrome and 12 in Firefox).

Chrome TC-CHK-016 encountered “under heavy load (queue full)” and produced no payment result. It counts as a failed test, but cannot establish whether the site accepted an expired card. Run 12 therefore remains invalid in the Final runs tab. Firefox reproduced DEF-017 in run 13, as did Chrome in separate runs 10, 14 and 18.

## Execution history

All five combined executions on 25–26 December encountered overload or a server error in at least one browser (risk R12). The Final runs tab records all attempts. No results from other executions were substituted into this report.
