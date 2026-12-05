# Assessment 02 — Business-user execution and reusable framework

## Package A — UAT business-owner experience

Acceptance requirements:
- A GUI / Windows executable for selecting a test suite and supplying test data (such as CSV or JSON).
- One-click controlled execution and saving a readable report with actual results.
- An optional natural-language agentic execution mode, with an approval boundary before actions.
- A step-by-step Markdown setup, configuration and operating guide for non-technical users.

## Package B — Application-independent QA skeleton

Acceptance requirements:
- No pre-defined application-specific test cases or test data in the skeleton.
- Configurable application URL and bounded runtime navigation discovery.
- Reusable multi-agent orchestration, nine specialist agents, target catalog of 39 reusable skills, Neo4j integration and Playwright execution.
- Senior testers can inspect discovered paths, validate expected business rules, approve scenarios, and review generated automation.
- Discovery must record evidence and coverage gaps; it must not infer complete coverage from a page limit or treat advisory model responses as executed actions.

## Review checklist

1. Verify clean installation and launcher behaviour.
2. Verify GUI suite/data selection, execution and report saving using synthetic data.
3. Verify a clean skeleton starts with zero application-specific tests.
4. Configure an approved demo URL and run controlled exploration.
5. Review observed facts and uncertainty, approve generated scenarios, and execute deterministic tests.
6. Check actual evidence, report provenance and independent validation.

## Status

The follow-up requirements are documented here. The latest v4.0 source package and GUI/skeleton release artifacts still need to be imported and independently exercised in the new repository. A completed bounded explorer stage or advisory response is not an end-to-end pass.
