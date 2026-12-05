# Assessment 01 — Undocumented application discovery

## Business problem

During a migration such as .NET to React, discover existing business flows, navigation, rules and dependencies without BRDs, wireframes or pre-existing test cases as discovery inputs. Generate reviewable scenarios and executable automation grounded in observed evidence.

## Original implementation

The published [inventory assessment runbook](https://github.com/ashokmanohar-ai/AgenticAI-QA/blob/main/assessment/README.md) describes repository source scanning, Neo4j graph ingestion/retrieval, human approval, Playwright CLI exploration, automation generation, execution and independent review with SQLite assertions.

Follow that runbook in a clone of the original repository. The original submission's reported results were 8/8 automated checks and 17/17 SQL assertions; these are historical results, not rerun here. The source runbook explicitly separates hand-authored reference checks from live AI-generated tests. Do not use reference checks as evidence of autonomous generation.

## Evidence

- [Original implementation](https://github.com/ashokmanohar-ai/AgenticAI-QA)
- [Assessment materials and offline results](https://github.com/ashokmanohar-ai/AgenticAI-QA/tree/main/assessment)
- [Historical dashboard](https://github.com/ashokmanohar-ai/AgenticAI-QA/blob/main/dashboard-inventory-discovered-tc001-tc008.html)

Confirm live graph retrieval, approval receipts, generated scenario provenance, browser results and SQL assertions on the reviewer machine. Hosted CI execution and full end-to-end coverage require separate evidence.
