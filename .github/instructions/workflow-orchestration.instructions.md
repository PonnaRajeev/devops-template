---
instruction: DevOps Workflow Orchestration Lifecycle
source-of-truth: .github/context/digital-twin.md
---

# Workflow Orchestration Instructions

Every change across this repository must adhere to the deterministic orchestration lifecycle, in strict order.
The framework itself is generated in two explicit execution phases before planning begins:

```
  PHASE 1 (devops-template tool repo): node scripts/devops-create.mjs --phase=1 [--target=<path>]
        │
        ▼
  PHASE 2 (target repo): node scripts/devops-create.mjs --phase=2 --target=<path>
        │
        ▼
  [Target Environment Selection]  ──▶  re-run PHASE 2 with --environment=<key>
        │
        ▼
  /plan  ──▶  /tasks  ──▶  /implement  ──▶  /review
```

1. **Phase 1 - /devops-create (tool repo)**: Generate/refresh the reusable framework in `devops-template` and register the downstream target in `.github/context/target-repository.md`.
2. **Phase 2 - /devops-create (target repo)**: Run full discovery and generate the complete framework inside the target repository, including the deployment-options matrix and the target-environment selection gate.
3. **Target Environment Selection**: The user studies `.github/deployment-options/deployment-options-matrix.md` and confirms the choice in `.github/deployment-options/target-environment-selection.md` (or sets it in the Phase 1 handoff); Phase 2 is then re-run to regenerate environment-specific skills, agents, instructions, prompts, and `.github/context/environment-profile.md`.
4. **/plan**: Formulate architecture impact, security analysis, dependencies, risks, validation steps, rollback strategy, effort, and acceptance criteria for the confirmed environment.
5. **/tasks**: Break down the plan into fine-grained tasks with owners, dependencies, priorities, validation steps, and definitions of done.
6. **/implement**: Execute tasks using specialized agents and skills, updating code/manifests and validating locally.
7. **/review**: Perform 8-dimensional production readiness review (Architecture, Infrastructure, Security, Reliability, Scalability, Performance, ORR, Deployment).

Planning must never begin before the target environment is confirmed and `.github/context/environment-profile.md` exists.
