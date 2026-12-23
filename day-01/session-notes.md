# Session notes

These notes summarise the Claude Code session. Personal details and keys are left out.

## First SpurQuality call

22 December 2026, `list_all_projects` on the `spurquality-mcp` server. The server timed out at first and connected on a retry.

| Project | Key | Status |
|---|---|---|
| DemoBlaze-07-HE | DMHE | Active |

## qa_setup

23 December 2026, on the `spurquality-qa-agents` server. Status: **saved**.

| Setting | Saved value |
|---|---|
| Project | DemoBlaze-07-HE |
| Project folder | `day-01/framework` |
| Language | typescript |
| Spec tool | cucumber |
| Test runner | cucumber-js |
| Web automation | playwright |
| Runner command | `npm test --` |
| Application | https://www.demoblaze.com/ |
| Environment | qa |
| RAG schema | `bootcamp2_demoblaze_07_he`, tables provisioned |

Two problems came up before this worked:

- On 22 December, `qa_switch` failed with `relation "project_profiles" does not exist`.
- For part of 23 December the server was connected, but its tools did not load. They came back without any change on this side.

The profile still needs attention before the results are used by other QA tools. It expects results in `cucumber-json` format, but the framework writes only an HTML report. Its step file pattern is `*Steps.ts`, but the framework uses `*.steps.ts`.

## Three more read-only calls

23 December 2026, on `spurquality-mcp`, for the project DemoBlaze-07-HE.

| Call | What it returned |
|---|---|
| `list_all_epics` | Success, 0 epics |
| `list_all_stories` | Success, 0 stories |
| `list_all_test_cases` | Success, 0 test cases |

Each reply also has the total count, page number, page size (25), whether there are more pages, and a link to the matching SpurQuality page. The lists are empty because nothing has been created in the project yet. The test cases in `framework/docs/` exist only in this repository.
