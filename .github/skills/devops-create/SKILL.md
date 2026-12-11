---
name: devops-create
description: Discover a target repository, synthesize its Architecture Digital Twin, and generate the complete architecture-driven DevOps framework.
argument-hint: <target-repo-path>
user-invocable: true
disable-model-invocation: true
---

# Skill: /devops-create

## Overview
Discovers and documents:
- Applications, Services, APIs
- Infrastructure & Cloud Resources
- Kubernetes Resources & Manifests
- CI/CD Pipelines & Deployment Flows
- Security Controls & Observability Components
- Network Topology, Dependencies, & Integrations

Builds the complete **Architecture Digital Twin** as the single source of truth and generates all directories under `.github/`:
`context/`, `agents/`, `skills/`, `instructions/`, `prompts/`, `commands/`, `workflows/`, `diagrams/`, `plans/`, `tasks/`, `reviews/`, `validation/`, `deployment-options/`.

## Two-Phase Generation
1. **Base generation** (always): Digital Twin context, base skills/agents/instructions/prompts, the deployment-options matrix, and the target-environment selection gate.
2. **Environment-aware regeneration** (on a confirmed selection): regenerates the platform deployment skill, deployment prompt, platform/deployment instructions, and the platform-engineer, SRE, and DevSecOps agents for the chosen target, plus `.github/context/environment-profile.md`.

## Execution Command
To execute programmatically or locally:
```bash
# Base generation + read a confirmed selection if present:
node scripts/devops-create.mjs <target-repo-path>

# Force a specific target environment (also cleans stale environment artifacts):
node scripts/devops-create.mjs <target-repo-path> --environment=<key>
```

Supported environment keys: `azure-static-web-apps`, `azure-container-apps`, `kubernetes-aks`, `aws-cloudfront-s3`.
