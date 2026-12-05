# Agentic AI–Driven QA Automation Framework

A consolidated technical assessment repository for autonomous business-flow discovery, intelligent automation generation and governed test execution.

## Assessment tracks

| Track | Purpose | Entry point |
|---|---|---|
| Original assessment | Discover application flows and rules during a technology migration without existing requirements or test cases | [Assessment 01](assessment-01/README.md) |
| Follow-up assessment | Enable business users to execute automation through a GUI and provide a reusable, application-independent framework for QA engineers | [Assessment 02](assessment-02/README.md) |

## Design principles

- AI reasoning and advisory output are separated from deterministic execution.
- Playwright provides browser-grounded evidence; Neo4j models discovered relationships.
- Human approval controls exploration and execution scope; independent validation protects expected business behaviour.
- Generated, reference and manually authored tests must be identified separately.
- A bounded discovery run is not proof of complete application coverage.

## Complete setup and user guide

[Read the full setup and operating guide](docs/COMPLETE-USER-GUIDE.md) for original source discovery, the UAT execution console and the application-independent multi-agent console.

## Original implementation and evidence

The original published source and historical reports remain available in [AgenticAI-QA](https://github.com/ashokmanohar-ai/AgenticAI-QA). Start with its [inventory assessment guide](https://github.com/ashokmanohar-ai/AgenticAI-QA/tree/main/assessment). Its documentation explicitly identifies the eight reference checks as hand-authored.

## Publication status

This repository currently serves as the consolidated assessment index. The complete user guide and an [aggregate historical evidence summary](execution-evidence/discovery-run-summary.json) are available. The v4.0 source, presentations and separate UAT executable package must still be imported before this repository can be treated as a standalone runnable distribution. The generic v4.0 console provides bounded browser discovery, graph export and advisory role handlers; it does not automatically generate or execute new customer business tests. Historical results are not new executions.

Use synthetic test data only. Do not commit credentials, real environment files, customer data, authenticated browser state or unreviewed execution logs.
