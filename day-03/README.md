# Day 3: more stories, automation and shared steps

Project: DemoBlaze-07-HE (DMHE). The work was done with Claude Code on 23 December 2026 and builds on [Day 2](../day-02/README.md).

## What was done

| Work | Result |
|---|---|
| Test cases for DMHE-ST-005, Place an order and see the confirmation | 7 written, reviewed, uploaded and added to RAG |
| Automation of those test cases | 7 of 7 automated |
| Execution of those test cases through Playwright MCP | DMHE-FTE-002, 7 of 7 passed |
| Coverage analysis of DMHE-ST-005 | 82 of 100, no changes made in SpurQuality |
| Feature files | Every scenario name starts with "Verify" and matches its test case title |
| Shared steps | Opening a page, reloading it and checking a message work in every module |
| Test cases for DMHE-ST-003, Add products to the cart | 5 written, reviewed, uploaded and added to RAG |
| Automation of the cart | All 12 cart test cases automated, and run one by one in Chromium |
| `qa_sync` | 29 framework files added to RAG |

The code is in the [framework](../day-01/framework/README.md), which stays in `day-01` because the CI workflow runs it from there. The session is in [session-export.md](session-export.md). Private details were removed and long results shortened.

## Coverage gaps in DMHE-ST-005

- No test case checks that a guest's cart is empty after an order.
- DMHE-TC-015 does not check the order details shown to a logged in customer.
- No test case enters only spaces as the name or credit card.
- The story does not say what should happen with an empty cart, or with an invalid card or expiry date.

## Suspected defect

A new visitor who opens the cart before the home page has finished loading sees a cart that is shared with other visitors. It held 47 products in Firefox and 45 in WebKit. The store has not given the visitor an ID yet and sends an empty one. The step "I launch the store" now waits for the products, so the tests do not depend on this. It has not been reported in SpurQuality yet.

## DMHE-ST-005: Place an order and see the confirmation

The story went through analyze, generate, review and upload. Its test cases are in the Checkout folder and were added to RAG. They are also automated in the framework.

| Test case | Title | Criteria |
|---|---|---|
| DMHE-TC-010 | Verify order form shows the cart total and asks for order details | 1 |
| DMHE-TC-011 | Verify guest can place an order with all details | 3, 4 |
| DMHE-TC-012 | Verify order is rejected when the name is empty | 2 |
| DMHE-TC-013 | Verify order is rejected when the credit card is empty | 2 |
| DMHE-TC-014 | Verify order is rejected when name and credit card are empty | 2 |
| DMHE-TC-015 | Verify cart is empty after a logged in customer completes an order | 3, 5 |
| DMHE-TC-016 | Verify guest can order with only name and card after a rejected attempt | 2, 3, 4 |

### Automation

The order form was explored through Playwright MCP, and the test cases were then automated with Playwright and Cucumber. Each scenario carries the ID of its test case as a tag.

| Test case | Framework scenario | Passed in |
|---|---|---|
| DMHE-TC-010 | TC-027 | Chromium, Firefox, WebKit |
| DMHE-TC-011 | TC-029, automated on Day 1 | Chromium, Firefox, WebKit |
| DMHE-TC-012, 013, 014 | TC-031 | Chromium, Firefox, WebKit |
| DMHE-TC-015 | TC-030 | Chromium, Firefox |
| DMHE-TC-016 | TC-032 | Chromium, Firefox |

To run them, use this command in `day-01/framework`. Each run places 3 made-up orders on the public demo site.

```sh
npm test -- --tags "@checkout and not @planned"
```

### Execution

Test execution: DMHE-FTE-002 Checkout, run 1, created from the 7 test cases above without a test plan. The results are in round DMHE-FTE-002-R1.

The test cases were run on 23 December 2026 on https://www.demoblaze.com/, in Chromium 159 through Playwright MCP. All 7 test cases and all 22 steps passed. The run placed 3 made-up orders. It is separate from the automated runs listed above, which are not recorded in SpurQuality.

### Review

The review of the 8 drafts led to these changes:

| Severity | Finding | Fix |
|---|---|---|
| Major | "No order is placed" was only checked by the missing confirmation | Also check that the product is still in the cart |
| Major | No test case used a logged in customer | DMHE-TC-015 uses one |
| Major | Two test cases overlapped, and each placed an extra order on a shared site | Merged into DMHE-TC-016 |
| Minor | The empty cart check did not confirm that the cart had a product first | Check added |
| Minor | One step contained several actions | Split into separate steps |

The story does not say what should happen with an empty cart, or with an invalid card or expiry date, so there are no test cases for these.

## DMHE-ST-003: Add products to the cart

The story also went through analyze, generate, review and upload. Its test cases are in the Cart folder and were added to RAG. They have not been recorded in a SpurQuality test execution yet.

| Test case | Title | Criteria | Framework scenario |
|---|---|---|---|
| DMHE-TC-017 | Verify guest can add a product to the cart | 1, 2 | TC-017 |
| DMHE-TC-018 | Verify customer can add a product to the cart | 1, 3 | TC-018 |
| DMHE-TC-019 | Verify guest can add different products to the cart | 1, 2 | Tagged with its SpurQuality ID |
| DMHE-TC-020 | Verify guest can add the same product to the cart twice | 1, 2 | TC-020 |
| DMHE-TC-021 | Verify product is not in the cart when it is only viewed | 1 | Tagged with its SpurQuality ID |

All five are automated and passed in Chromium, Firefox and WebKit, together with the other cart scenarios of the framework. The scenarios that log in passed in Firefox and WebKit before the last small change to the framework, and were rerun only in Chromium after it. The framework scenario for DMHE-TC-020 also checks that the product has two rows. Update it when the change planned in DMHE-ST-004, one row with a quantity, goes live.

To run every cart test case, use this command in `day-01/framework`. It places no orders, but it needs the test account.

```sh
npm test -- --tags "@cart or @DMHE-TC-017 or @DMHE-TC-018"
```

The framework's features, steps, page objects, locators and test data were added to RAG with `qa_sync`.
