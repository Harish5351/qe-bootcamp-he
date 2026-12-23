# Test plan: Product Store (demoblaze.com)

| | |
|---|---|
| Date | 23 December 2026 |
| Requirements | [BRD.md](BRD.md) |
| Test cases | [TEST_CASES.md](TEST_CASES.md) |
| Estimates | [ESTIMATES.md](ESTIMATES.md) |
| Suspected defects | [OBSERVATIONS.md](OBSERVATIONS.md) |

## 1. Objectives

- Show that shoppers can find products, use the cart, place orders and use an account.
- Find defects in the main flows before they reach shoppers.
- Build an automated regression suite that gives a reliable result on every run.
- Give the business the facts it needs to confirm the assumed requirements.

## 2. Scope

**In scope:** all functional requirements in the BRD, plus browser support, phone layout, page speed and accessibility.

**Out of scope:** load, security and penetration testing, real payments, and the store's internal systems. FR-029, NFR-005 and NFR-006 have no test cases. The traceability matrix explains why.

## 3. Approach

1. Test the high-priority flows first: product, cart, checkout and account.
2. Run new test cases by hand once, then automate those marked **Yes**.
3. Explore each module for up to 30 minutes per cycle to find what the written cases miss.
4. Record every failure as a defect, or link it to an existing observation.

### Test levels

| Level | Covered here | Notes |
|---|---|---|
| Unit and integration | No | Needs the source code, which belongs to the site's owner |
| System | Yes | The main focus, through the user interface |
| Acceptance | Yes | The business confirms the BRD and reviews the results |

### Test types

| Type | How |
|---|---|
| Smoke | A few automated checks on every push to `main` |
| Functional | Positive, negative and edge cases, automated and manual |
| Regression | All automated scenarios tagged `@regression`, plus the manual cases |
| Cross-browser | The automated suite, run once per browser |
| Usability, accessibility and phone layout | Manual |
| Page speed | Manual measurement, for information |

## 4. Environments and browsers

| Environment | Address | Notes |
|---|---|---|
| qa | https://www.demoblaze.com/ | Placeholder. Points at the public site |
| stage | https://www.demoblaze.com/ | Placeholder. Points at the public site |
| prod | https://www.demoblaze.com/ | The public site |

Until separate addresses exist, a pass on qa or stage says nothing extra about those environments.

Browsers are Chromium (default), Firefox and WebKit. Manual phone checks use a 375 x 740 screen.

## 5. Test data

- Use made-up data only. The card number is always 0000 0000 0000 0000, and email addresses use example.com.
- Automated test data is in `testdata/`, with one file per feature and one entry per scenario name.
- Use one dedicated account for tests that need a customer. Keep its password in an environment variable or CI secret, never in the repository.
- Sign up tests create a new, unique username on each run. Run them only in regression.
- Each test starts with a known cart. Guest tests get one from a fresh browser. Customer tests empty the account's cart first.
- Customer tests share one account, so do not run them at the same time. Use one account per worker if tests later run in parallel.
- Prices and product names come from the live catalogue. Check them if several tests fail together.

## 6. Entry and exit criteria

**Entry**

- The site is available and the smoke test passes.
- The test cases for the cycle have been reviewed.
- The test account and test data are ready.

**Exit**

- All high-priority cases have been run.
- At least 95% of all planned cases have been run.
- No Critical or High defect is open, unless the business accepts it in writing.
- Every failure has a defect or a link to an observation.
- The test report has been shared.

**Pause testing** if the site is down, or if log in or the cart does not work at all. Continue when the smoke test passes again.

## 7. Defects

**Severity** is the effect on shoppers. The tester suggests it.

| Severity | Definition | Example |
|---|---|---|
| Critical | A main flow is impossible for everyone, or data is lost | Nobody can place an order |
| High | A main flow gives a wrong result, or private data is exposed | An order is accepted with an empty cart |
| Medium | A feature is wrong, but there is another way | Previous shows the wrong products |
| Low | Cosmetic or a small inconvenience | A spelling error |

**Priority** is how soon to fix it. The product owner decides.

| Priority | Fix |
|---|---|
| P1 | Immediately |
| P2 | Before the next release |
| P3 | In a planned release |
| P4 | When convenient |

## 8. Roles

| Role | Responsibility |
|---|---|
| Product owner | Confirms requirements, answers open questions, sets defect priority |
| Test lead | Owns this plan, the estimates and the reports |
| Testers | Design and run tests, report defects, automate scenarios |
| Developers | Fix defects and explain changes |

One person can hold more than one role.

## 9. Deliverables

- BRD, test plan, test cases, estimates and observations in `docs/`
- Feature files in `features/`, and later the automation behind them
- An HTML report for each automated run, with screenshots and videos of failures
- A summary report for each regression cycle

## 10. Risks

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| Assumed requirements turn out to be wrong | High | High | Get answers to the BRD questions before automating those cases |
| Other users or the owner change the shared site | Medium | High | Tests create their own data. Check the catalogue before each cycle |
| Slow responses make tests unreliable | Medium | Medium | Wait for results on the page, never for a fixed time. Review scenarios that pass only on a retry |
| Several tests use the same account | Medium | Medium | Run customer tests one at a time, and empty the cart first |
| Test orders and accounts build up | Medium | Low | Keep them out of the smoke test. Create accounts only in the sign up test |
| QA and stage are not separate | High | Medium | Say so in every report until real addresses exist |

## 11. Automation

The framework uses Playwright, Cucumber and TypeScript. The [README](../README.md) explains how to run it and add tests.

- Scenarios are written in business language, with one feature file per module.
- Scenario names start with "Verify" and match the test case title. A scenario outline adds the details of each example.
- Steps that several modules need are shared. The README lists them.
- New scenarios are tagged `@planned` until their steps and test data are written. Remove the tag when a scenario passes.
- `@smoke-candidate` marks scenarios recommended for the smoke test. Change it to `@smoke` once the scenario has been stable for 10 runs in a row, because CI runs `@smoke` on every push.
- Every scenario has its test case ID as a tag. Test cases that are only in SpurQuality use that ID, such as `@DMHE-TC-021`. The exception is TC-001, whose existing scenario was left unchanged.

While planned scenarios exist, leave them out of full runs:

```sh
npm test -- --tags "not @planned"
```

**What is automated:** stable flows with a clear result that need repeating in every cycle.

**What stays manual**

| Cases | Why |
|---|---|
| Suspected defects | They would fail on every run. Automate them once the rule is confirmed and fixed |
| Promotion banner and video | Low value, and dependent on timing or browser support |
| Phone layout, keyboard use and screen readers | They need human judgement |
| Page speed | Results on a shared public site vary too much |
| Delivery of contact messages | Needs access to the receiving system |
| Closing the order form | Not confirmed yet. Automate after a manual check |
