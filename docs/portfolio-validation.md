# Validation and limits

Dated review: 17 December 2026. These are executed software checks on fictional data, not recruiter feedback or evidence of organizational effectiveness.

Baseline commit: `0e9549482d98dc59fe9909fcad59a96f29007f82`. The after column records execution from a fresh local clone of the review branch. GitHub PR checks are separate.

| Check | Command or method | Before | After |
|---|---|---|---|
| Clean setup | `npm ci; npx playwright install chromium` | Pass | Pass, fresh npm ci and locked Chromium |
| Links | `python3 scripts/check_links.py` | Pass | Pass |
| Desktop/mobile browser checks | `npm test` | 4 checks passed | 6 passed across desktop and mobile, including axe checks |
| npm advisories | `npm audit --json` | 0 reported vulnerabilities | 0 reported vulnerabilities |

## Reproduce and interpret

Use the supported Python version and commands in the README. Python checks used 3.12 on macOS ARM64. Browser checks used Node 22.23.4 and the locked Playwright browser.

A passing test proves only its asserted behavior and cases. It does not prove fair summarization, independent routing coverage, authenticated approval, legal compliance, employee adoption or business outcomes.

## Not run

- A new paid live-model evaluation or provider cost/latency measurement.
- An unseen practitioner-authored evaluation or real employee pilot.
- Windows execution in this local audit, production access/privacy certification, or an exhaustive assistive-technology audit.

Check the PR’s exact-head CI before merging. Independent examples do not establish organizational outcomes.
