---
instruction: DevOps Workflow Orchestration Lifecycle
source-of-truth: .github/context/digital-twin.md
---

# Workflow Orchestration Instructions

Every change across this repository must adhere to the 4-phase orchestration lifecycle:

```
  /plan  ──▶  /tasks  ──▶  /implement  ──▶  /review
```

1. **/plan**: Formulate architecture impact, security analysis, dependencies, risks, validation steps, rollback strategy, effort, and acceptance criteria.
2. **/tasks**: Break down the plan into fine-grained tasks with owners, dependencies, priorities, validation steps, and definitions of done.
3. **/implement**: Execute tasks using specialized agents and skills, updating code/manifests and validating locally.
4. **/review**: Perform 8-dimensional production readiness review (Architecture, Infrastructure, Security, Reliability, Scalability, Performance, ORR, Deployment).
