# Effort estimates: Product Store (demoblaze.com)

| | |
|---|---|
| Date | 23 December 2026 |
| Based on | 59 test cases in [TEST_CASES.md](TEST_CASES.md), 38 of them to automate |

**The most likely effort is 212.4 hours, including contingency. That is 36 working days for one tester or 20 for two.**

These figures are for people doing the work, not for AI tools. They are planning estimates, not measurements. Review them after the first module is finished.

## Most likely hours by module

| Module | Cases | To automate | Test design | Manual execution | Automation | Maintenance | Total |
|---|---:|---:|---:|---:|---:|---:|---:|
| Home | 12 | 6 | 6.0 | 9.0 | 9.0 | 1.8 | 25.8 |
| Product | 6 | 4 | 3.0 | 4.5 | 6.0 | 1.2 | 14.7 |
| Cart | 8 | 8 | 4.0 | 6.0 | 16.0 | 3.2 | 29.2 |
| Checkout | 11 | 6 | 5.5 | 8.3 | 15.0 | 3.0 | 31.8 |
| Account | 11 | 11 | 5.5 | 8.3 | 22.0 | 4.4 | 40.2 |
| Contact | 4 | 1 | 2.0 | 3.0 | 1.5 | 0.3 | 6.8 |
| About | 2 | 1 | 1.0 | 1.5 | 1.5 | 0.3 | 4.3 |
| Cross-cutting | 5 | 0 | 2.5 | 15.0 | 0.0 | 0.0 | 17.5 |
| Shared automation setup | - | - | 0.0 | 0.0 | 12.0 | 2.4 | 14.4 |
| **Total** | **59** | **37** | **29.5** | **55.6** | **83.0** | **16.6** | **184.7** |

- "To automate" leaves out TC-001, which is already automated.
- "Shared automation setup" covers page objects, login, test accounts and test data that several modules use.

## Range by module

Hours for all four activities together.

| Module | Optimistic | Most likely | Pessimistic |
|---|---:|---:|---:|
| Home | 19.5 | 25.8 | 41.3 |
| Product | 11.1 | 14.7 | 23.5 |
| Cart | 21.9 | 29.2 | 46.7 |
| Checkout | 23.9 | 31.8 | 50.9 |
| Account | 30.1 | 40.2 | 64.3 |
| Contact | 5.1 | 6.8 | 10.9 |
| About | 3.2 | 4.3 | 6.9 |
| Cross-cutting | 13.2 | 17.5 | 28.0 |
| Shared automation setup | 10.8 | 14.4 | 23.0 |
| **Total** | **138.8** | **184.7** | **295.5** |
| Contingency (15%) | 20.8 | 27.7 | 44.3 |
| **Total with contingency** | **159.6** | **212.4** | **339.8** |

## Range by activity

| Activity | Optimistic | Most likely | Pessimistic |
|---|---:|---:|---:|
| Test design | 22.2 | 29.5 | 47.2 |
| Manual execution | 41.8 | 55.6 | 89.0 |
| Automation | 62.3 | 83.0 | 132.8 |
| Maintenance | 12.5 | 16.6 | 26.5 |
| **Total** | **138.8** | **184.7** | **295.5** |

## Duration

Working days, including contingency and rounded up.

| Team | Optimistic | Most likely | Pessimistic |
|---|---:|---:|---:|
| One tester | 27 | 36 | 57 |
| Two testers | 15 | 20 | 32 |

Two testers do not halve the time, because 10% of their effort goes to coordination.

## Assumptions

| Topic | Assumption |
|---|---|
| Experience | Each tester has 2 to 3 years of experience and knows Playwright, Cucumber and TypeScript. Add about 30% to automation for someone new to them |
| Working day | 6 productive hours |
| Test design | 0.5 hours per case, including review. The cases in this project are a draft, so the actual time may be lower |
| Manual execution | 3 regression cycles of all cases, at 0.25 hours per case and cycle. Cross-cutting cases take 1 hour each |
| Automation | 1.5 hours per case for Home, Product, Contact and About, 2 for Cart and Account, and 2.5 for Checkout. Includes review and runs in three browsers |
| Maintenance | 20% of the automation effort, covering the same 3 cycles |
| Range | Optimistic is 75% of the most likely figure. Pessimistic is 160% |
| Site | It stays available, and its catalogue and messages do not change much |

As cases are automated, less manual execution is needed in later cycles. The estimate does not count that saving.

## Not included

- Test planning, reporting and meetings
- Fixing defects, and retesting beyond the 3 cycles
- Automating the cases that are blocked by suspected defects
- Load, security and penetration testing
- Setting up separate QA or stage environments
