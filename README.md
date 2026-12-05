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

## Original implementation and evidence

The original published source and historical reports remain available in [AgenticAI-QA](https://github.com/ashokmanohar-ai/AgenticAI-QA). Start with its [inventory assessment guide](https://github.com/ashokmanohar-ai/AgenticAI-QA/tree/main/assessment). Its documentation explicitly identifies the eight reference checks as hand-authored.

## Publication status

This repository currently serves as the consolidated assessment index. The latest executable framework, GUI, reusable skeleton, detailed user guide, presentations and updated execution evidence must be imported from the reviewed release packages before this repository can be treated as a standalone runnable distribution. Historical results are not new executions.

Use synthetic test data only. Do not commit credentials, real environment files, customer data, authenticated browser state or unreviewed execution logs.
