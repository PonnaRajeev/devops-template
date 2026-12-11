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

## Two-Phase Generation
1. **Base Generation**: emits the Architecture Digital Twin, base skills/agents/instructions/prompts, the deployment-options matrix, and the target-environment selection gate (`PENDING_CONFIRMATION`).
2. **Environment-Aware Regeneration**: once the target environment is confirmed (in `target-environment-selection.md` or via `--environment=<key>`), regenerates:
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
node scripts/devops-create.mjs <target-repo-path>                     # base + read confirmed selection
node scripts/devops-create.mjs <target-repo-path> --environment=<key> # force target environment
```
Supported keys: `azure-static-web-apps`, `azure-container-apps`, `kubernetes-aks`, `aws-cloudfront-s3`.
