---
command: devops-create
description: Discover repository evidence and build the complete Architecture Digital Twin and DevOps framework.
workflow-stage: 0
source-of-truth: .github/context/digital-twin.md
---

# Command: /devops-create

## Purpose
Discovers and documents all repository applications, services, APIs, infrastructure, cloud resources, Kubernetes resources, CI/CD pipelines, security controls, observability components, network topology, dependencies, integrations, and deployment flows.

Generates the complete Architecture Digital Twin and initializes:
- `.github/context/`
- `.github/agents/`
- `.github/skills/`
- `.github/instructions/`
- `.github/prompts/`
- `.github/commands/`
- `.github/workflows/`
- `.github/diagrams/`
- `.github/plans/`
- `.github/tasks/`
- `.github/reviews/`
- `.github/validation/`
- `.github/deployment-options/` (Deployment options matrix, security/scalability/cost analysis, and target selection gate)

## Two-Stage Execution (Tool Repo vs Target Repo)
The framework is generated in two explicit, sequential execution phases:

**Phase 1 — run inside the `devops-template` tool repository:**
```bash
node scripts/devops-create.mjs --phase=1
node scripts/devops-create.mjs --phase=1 --target="<absolute-path-to-target-repo>"
```
Generates/refreshes the reusable framework in `devops-template` (context, agents, skills, instructions, prompts, commands, workflows, diagrams, plans, tasks, reviews, validation, deployment-options) and writes the target registration handoff to `.github/context/target-repository.md`.

**Phase 2 — run against the target repository:**
```bash
node scripts/devops-create.mjs --phase=2 --target="<absolute-path-to-target-repo>" --environment=<key>
node scripts/devops-create.mjs --phase=2   # uses the Phase 1 handoff target + confirmed selection
```
Generates the full framework inside the target repository and, once the environment is confirmed, the environment-specific artifacts.

## Generation Layers
1. **Base Generation**: emits the Architecture Digital Twin, base skills/agents/instructions/prompts, the deployment-options matrix, and the target-environment selection gate (`PENDING_CONFIRMATION`).
2. **Environment-Aware Regeneration**: once the target environment is confirmed (in `target-environment-selection.md` or the Phase 1 handoff, or via `--environment=<key>`), regenerates:
   - `.github/skills/deploy-<env>/SKILL.md`
   - `.github/prompts/deploy-<env>.prompt.md`
   - `.github/instructions/platform.instructions.md`
   - `.github/instructions/deployment.instructions.md`
   - `.github/agents/platform-engineer.agent.md`
   - `.github/agents/sre-observability-engineer.agent.md`
   - `.github/agents/devsecops-engineer.agent.md`
   - `.github/context/environment-profile.md`
   - `.github/validation/environment-readiness.md`
   and appends the selected-environment section to `.github/context/digital-twin.md` and `.github/copilot-instructions.md`.

## Usage
```bash
node scripts/devops-create.mjs --phase=1 [--target=<path>]                  # tool repo base framework
node scripts/devops-create.mjs --phase=2 --target=<path> --environment=<key> # target repo generation
node scripts/devops-create.mjs <target-repo-path>                            # legacy: single-repository generation
node scripts/devops-create.mjs <target-repo-path> --environment=<key>        # legacy: force environment
```
Supported keys: `azure-static-web-apps`, `azure-container-apps`, `kubernetes-aks`, `kubernetes-eks`, `kubernetes-gke`, `aws-cloudfront-s3`, `aws-ecs-fargate`, `gcp-cloud-run`, `azure-app-service`.
