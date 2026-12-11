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

## Two-Stage Execution
**Phase 1 — in the `devops-template` tool repository:** generates/refreshes the reusable framework here and registers the downstream target in `.github/context/target-repository.md`.
```bash
node scripts/devops-create.mjs --phase=1 [--target="<absolute-path-to-target-repo>"]
```

**Phase 2 — against the target repository:** generates the full framework in the target repo, then applies environment-aware regeneration once the target environment is confirmed.
```bash
node scripts/devops-create.mjs --phase=2 --target="<absolute-path-to-target-repo>" --environment=<key>
node scripts/devops-create.mjs --phase=2   # uses Phase 1 handoff + confirmed selection
```

## Generation Layers
1. **Base generation** (always): Digital Twin context, base skills/agents/instructions/prompts, the deployment-options matrix, and the target-environment selection gate.
2. **Environment-aware regeneration** (on a confirmed selection): regenerates the platform deployment skill, deployment prompt, platform/deployment instructions, and the platform-engineer, SRE, and DevSecOps agents for the chosen target, plus `.github/context/environment-profile.md`.

## Supported Environment Keys
`azure-static-web-apps`, `azure-container-apps`, `kubernetes-aks`, `kubernetes-eks`, `kubernetes-gke`, `aws-cloudfront-s3`, `aws-ecs-fargate`, `gcp-cloud-run`, `azure-app-service`.
