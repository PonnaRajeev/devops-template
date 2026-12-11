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
`context/`, `agents/`, `skills/`, `instructions/`, `prompts/`, `commands/`, `workflows/`, `diagrams/`, `plans/`, `tasks/`, `reviews/`, `validation/`.

## Execution Command
To execute programmatically or locally:
```bash
node scripts/devops-create.mjs <target-repo-path>
```
