---
instruction: DevOps Workflow Orchestration Lifecycle
source-of-truth: .github/context/digital-twin.md
---

# Workflow Orchestration Instructions

Every change across this repository must adhere to the 5-stage orchestration lifecycle, in strict order:

```
  /devops-create  ──▶  [Target Environment Selection]  ──▶  /plan  ──▶  /tasks  ──▶  /implement  ──▶  /review
```

1. **/devops-create**: Build the Architecture Digital Twin, the base framework, the deployment-options matrix, and the target-environment selection gate.
2. **Target Environment Selection**: The user studies `.github/deployment-options/deployment-options-matrix.md` and confirms the choice in `.github/deployment-options/target-environment-selection.md`; `/devops-create` is then re-run to regenerate environment-specific skills, agents, instructions, prompts, and `.github/context/environment-profile.md`.
3. **/plan**: Formulate architecture impact, security analysis, dependencies, risks, validation steps, rollback strategy, effort, and acceptance criteria for the confirmed environment.
4. **/tasks**: Break down the plan into fine-grained tasks with owners, dependencies, priorities, validation steps, and definitions of done.
5. **/implement**: Execute tasks using specialized agents and skills, updating code/manifests and validating locally.
6. **/review**: Perform 8-dimensional production readiness review (Architecture, Infrastructure, Security, Reliability, Scalability, Performance, ORR, Deployment).

Planning must never begin before the target environment is confirmed and `.github/context/environment-profile.md` exists.
