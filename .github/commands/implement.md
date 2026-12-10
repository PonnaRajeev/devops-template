---
command: implement
description: Execute approved tasks using specialized agents and skills, updating the repository and validating changes.
workflow-stage: 3
prerequisite-stage: /tasks
next-stage: /review
source-of-truth: .github/context/digital-twin.md
---

# Command: /implement

## Purpose
Execute tasks specified in `.github/tasks/*.tasks.md`, applying surgical, high-integrity code, infrastructure, and configuration changes while maintaining alignment with the Architecture Digital Twin.

## Execution Rules
1. Never implement without an approved task file.
2. Ground all changes in `.github/context/digital-twin.md`.
3. Run local validations (tests, typecheck, lint, manifest validation) after every change.
4. Document exact implementation results and diffs.

## Output Specifications
Generate an execution log and implementation summary detailing:
- Modified files and rationale
- Validation commands executed and output
- Task completion checklist updates
