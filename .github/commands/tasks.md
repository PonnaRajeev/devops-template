---
command: tasks
description: Convert an approved implementation plan into fine-grained executable tasks with owners, dependencies, and definitions of done.
workflow-stage: 2
prerequisite-stage: /plan
next-stage: /implement
source-of-truth: .github/context/digital-twin.md
---

# Command: /tasks

## Purpose
Decompose an existing `.github/plans/*.plan.md` into a structured, dependency-ordered backlog of actionable engineering tasks.

## Mandatory Inputs
- Target plan: `.github/plans/<plan-name>.plan.md`
- Digital twin: `.github/context/digital-twin.md`

## Output Specifications
Each task must specify:
1. **Task ID**: Kebab-case unique identifier (e.g., `TASK-001-sec-context`)
2. **Title & Objective**: Concise, action-oriented statement.
3. **Owner Persona**: Corresponding agent (e.g., `devops-architect`, `platform-engineer`, `devsecops-engineer`).
4. **Dependencies**: Prerequisites that must complete before this task begins.
5. **Priority**: Critical / High / Medium / Low.
6. **Validation Steps**: Exact commands or automated tests to confirm completion.
7. **Definition of Done**: Objective, verifiable closure criteria.

## Storage Location
Save generated tasks into `.github/tasks/<plan-name>.tasks.md`.
