# Day 1: setup, test framework and first SpurQuality calls

## Tool versions

| Tool | Version |
|---|---|
| Windows | 11 Home Single Language |
| Node.js | 26.13.0 |
| npm | 11.20.0 |
| Git | 2.56.0 |
| VS Code | 1.144.1 |
| Claude Code | 2.1.357 |
| Cucumber (`@cucumber/cucumber`) | 13.3.0 |
| Playwright (`@playwright/test`) | 1.66.1 |
| TypeScript | 7.1.2 |

## What was done

1. Connected three MCP servers to Claude Code: SpurQuality, SpurQL QA agents and Playwright.
2. Explored https://www.demoblaze.com/ through Playwright MCP.
3. Built a UI test framework with Playwright, Cucumber and TypeScript, using Claude Code.
4. Wrote a BRD, test plan, test cases, estimates and a list of suspected defects.
5. Automated the first smoke test, then a second one (see below).
6. Saved the project profile with `qa_setup`, and made read-only SpurQuality calls.

## Outcome

| Item | Result |
|---|---|
| First smoke test: product categories are displayed | Passed |
| Second smoke test: the first page of the catalogue lists products with prices | Passed |
| Four more automated scenarios: product page, cart, guest order and log in | Passed in Chromium, Firefox and WebKit |
| `qa_setup` | Profile saved |
| SpurQuality calls | All four succeeded |

A GitHub Actions workflow runs the smoke tests on every push to `main`. It has not run yet. Another 32 scenarios are written but not automated, and are tagged `@planned`.

## Contents

- [framework/](framework/README.md): the test framework and how to run it
- [framework/docs/](framework/docs/): BRD, test plan, test cases, estimates and observations
- [session-notes.md](session-notes.md): `qa_setup`, the SpurQuality calls and what each returned
- [mcp-setup.md](mcp-setup.md): what the client, servers and tools are in this setup
