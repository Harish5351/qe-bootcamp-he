# Day 2: requirements, knowledge base and test cases

Project: DemoBlaze-07-HE (DMHE). The work was done with Claude Code.

## Progress

| Lab step | Status |
|---|---|
| 1. Create the PRD and add it to RAG | Done |
| 2. Ask questions and check the answers | Done |
| 3. Change and remove a requirement, re-ingest, delete outdated content | Done |
| 4. Create epics and stories, and add them to RAG | Done |
| 5. Analyze, generate and review test cases for one story | Done, for DMHE-ST-007 |
| 6. Upload the approved test cases and add them to RAG | Done |
| 7. Create a test plan and an execution | Done |
| 8. Execute the tests and record the results | Done, 9 of 9 passed |

The full session is in [session-export.md](session-export.md). Private details were removed and long results shortened.

## IDs

| Epic | Stories |
|---|---|
| DMHE-EP-001 Browse the catalogue | DMHE-ST-001 View and filter products<br>DMHE-ST-002 View a product |
| DMHE-EP-002 Manage the cart | DMHE-ST-003 Add products to the cart<br>DMHE-ST-004 View the cart and remove products |
| DMHE-EP-003 Place an order | DMHE-ST-005 Place an order and see the confirmation |
| DMHE-EP-004 Customer account | DMHE-ST-006 Sign up<br>DMHE-ST-007 Log in and log out |
| DMHE-EP-005 Contact the store | DMHE-ST-008 Send a message to the store |

Test cases for DMHE-ST-007, in the Account folder:

| Test case | Title | Criteria |
|---|---|---|
| DMHE-TC-001 | Verify customer can log in with correct details | 1 |
| DMHE-TC-002 | Verify log in is rejected when both details are empty | 2 |
| DMHE-TC-003 | Verify log in is rejected when the username is empty | 2 |
| DMHE-TC-004 | Verify log in is rejected when the password is empty | 2 |
| DMHE-TC-005 | Verify log in is rejected for an unknown username | 3 |
| DMHE-TC-006 | Verify log in is rejected for a wrong password | 4 |
| DMHE-TC-007 | Verify customer can log out | 5 |
| DMHE-TC-008 | Verify customer can log in after a failed attempt | 1, 4 |
| DMHE-TC-009 | Verify customer stays logged out after reloading the page | 5 |

Test plan: DMHE-TP-001 Log in and log out, with the 9 test cases above.

Test execution: DMHE-FTE-001 Log in and log out, run 1, created from DMHE-TP-001. The results are in round DMHE-FTE-001-R1.

## Notes on steps 1 to 4

The [PRD](demoblaze-prd.md) was first added to RAG as version 1.0. These questions were then asked with `qa_ask`:

| Question | Answer | Matches the PRD |
|---|---|---|
| Which categories does the home page show, and in what order? | Phones, Laptops, Monitors | Yes, PRD-01 |
| What happens when the same product is added twice? | It has two rows, and both count in the total | Yes, PRD-07 |
| Which order details are required? | Name and credit card, or "Please fill out Name and Creditcard." is shown | Yes, PRD-10 |
| How does the promotion banner behave? | 3 slides that move by themselves or with the arrows | Yes, PRD-04 |
| What is the minimum password length? | The PRD does not say | Yes, it is not covered |

Version 1.1 changed PRD-07 and removed PRD-04:

- PRD-07 now says that a product added more than once has one row with its quantity. This is an exercise. The live site still shows two rows.
- After re-ingesting with the force option, the answer about the cart changed, and nothing about the banner was found.
- Re-ingesting under the same title had already replaced the old text, so no outdated entry was left. To practise the delete step, `doc:demoblaze-prd.md` was listed, deleted after confirmation (2 chunks), and added again as version 1.1.

## Notes on step 5

Eight test cases were drafted for DMHE-ST-007 and reviewed with `qa_test_case_review`. These findings were fixed before the upload:

| Severity | Finding | Fix |
|---|---|---|
| Major | Test data was vague | Exact values, or the name of the setting that holds them |
| Major | Rejected log ins only checked the message | Also check that the visitor is still logged out |
| Major | Log out did not check that "Welcome" and Log out are gone | Check added |
| Minor | Starting state was missing or incomplete | Preconditions added |
| Minor | No link to the acceptance criteria | Tags AC-1 to AC-5 added |
| Minor | Nothing checked that the log out lasts | DMHE-TC-009 added |

`TEST_USERNAME` and `TEST_PASSWORD` in the test cases are settings in the framework's `.env` file, which is not committed.

## Notes on step 6

The 9 test cases were uploaded one at a time, and later added to RAG by their IDs. To check this, `qa_ask` was asked which test cases check that log in is rejected and what message each one expects.

| Test case | Checks | Expected message |
|---|---|---|
| DMHE-TC-002 | Both details empty | "Please fill out Username and Password." |
| DMHE-TC-003 | Username empty | "Please fill out Username and Password." |
| DMHE-TC-004 | Password empty | "Please fill out Username and Password." |
| DMHE-TC-005 | Unknown username | "User does not exist." |
| DMHE-TC-006 | Wrong password | "Wrong password." |

- All 9 test cases were found, and the answer matched the PRD.
- RAG holds only the title and preconditions of each test case, not its steps or expected results. The messages in the answer came from PRD-14.

## Notes on step 8

The 9 test cases were run on 23 December 2026 on https://www.demoblaze.com/, in Chromium 159 through Playwright MCP. All 9 test cases and all 26 steps passed. The result of each step was recorded in DMHE-FTE-001.

- Each test case ran in its own clean browser session.
- After each rejected log in, the test waited 6 seconds before checking that the visitor was still logged out, because a successful log in can take a few seconds to show.
- No accounts or orders were created.
