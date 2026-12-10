---
name: devops-create
description: Discover a target repository, synthesize its Architecture Digital Twin as the source of truth, and generate the complete architecture-driven DevOps framework.
argument-hint: <target-repo-path>
user-invocable: true
disable-model-invocation: true
---

# Skill: /devops-create

## Overview
`/devops-create` analyzes a target repository, constructs an immutable **Architecture Digital Twin** as the definitive source of truth, and synthesizes an enterprise-grade, architecture-driven DevOps engineering framework.

## Input
Supply the target repository path after the slash command:
```text
/devops-create C:\path\to\target-repo
/devops-create ../my-service
/devops-create /workspace/my-service
```
Accepts an absolute Windows path, absolute POSIX path, or relative workspace path. If no path is supplied, prompts the user to provide the target directory.

## Execution Workflow

### 1. Discovery & Documentation
Deeply inspect the entire repository and document:
- **Applications**: Language, runtime, package manifests, build scripts.
- **Services**: Server entry points, background workers, microservices.
- **APIs**: REST, GraphQL, gRPC endpoints, route handlers, controllers.
- **Infrastructure**: Containers, VMs, Terraform, Bicep, Pulumi, CloudFormation.
- **Cloud Resources**: AWS, Azure, GCP, OCI, on-premises resources.
- **Kubernetes Resources**: Deployments, Services, Ingresses, ConfigMaps, Secrets, ServiceAccounts, PDBs, HPAs.
- **CI/CD Pipelines**: GitHub Actions, Harness CD, GitLab CI, Azure Pipelines, Jenkins.
- **Security Controls**: Non-root containers, capability dropping, secret quarantine, SAST/DAST, policy-as-code (OPA/Rego).
- **Observability Components**: Health probes, metrics, structured logging, tracing.
- **Network Topology**: Ingress rules, service VIPs, container ports, egress boundaries.
- **Dependencies**: Direct runtime and development packages.
- **Integrations**: Databases, caches, message brokers, external SaaS APIs.
- **Deployment Flows**: Multi-stage promotion (Dev -> Staging -> Prod), rolling updates, automated rollback.

### 2. Architecture Digital Twin Synthesis
Construct the formal Architecture Digital Twin under `.github/context/`:
- `digital-twin.md` (Master Source of Truth)
- `system-architecture.md`
- `infrastructure-topology.md`
- `runtime-architecture.md`
- `deployment-architecture.md`
- `security-architecture.md`
- `data-flows.md`
- `network-flows.md`
- `service-dependencies.md`
- `platform-architecture.md`

### 3. Framework Generation
Generate all required directories and assets under `.github/`:
1. `.github/context/`: The 10 digital twin context files.
2. `.github/agents/`: Specialized agent personas (`devops-architect`, `platform-engineer`, `devsecops-engineer`, `sre-observability-engineer`, `release-orchestrator`).
3. `.github/skills/`: Slash-command skills (`plan`, `tasks`, `implement`, `review`, `devops-create`).
4. `.github/instructions/`: Scoped instructions for architecture, infrastructure, platform, runtime, deployment, security, observability, network, workflow orchestration, and digital twin fidelity.
5. `.github/prompts/`: Reusable prompt templates for `/plan`, `/tasks`, `/implement`, `/review`, and `/devops-create`.
6. `.github/commands/`: Formal command specifications for `/plan`, `/tasks`, `/implement`, `/review`, and `/devops-create`.
7. `.github/workflows/`: GitHub Actions workflows enforcing workflow orchestration and architecture validation.
8. `.github/diagrams/`: Mermaid visual diagrams for system architecture, deployment topology, network topology, data flows, service dependencies, and workflow orchestration.
9. `.github/plans/`: Baseline implementation and deployment strategy.
10. `.github/tasks/`: Executable task backlog with owners, dependencies, and definitions of done.
11. `.github/reviews/`: 8-dimensional operational readiness and architecture review.
12. `.github/validation/`: Validation report verifying all 7 coverage dimensions.

### 4. Workflow Orchestration Enforcement
Enforce the mandatory change lifecycle:
```text
  /plan  ──▶  /tasks  ──▶  /implement  ──▶  /review
```

### 5. Automated Execution
To execute the automated discovery and generation engine via CLI:
```bash
node scripts/devops-create.mjs <target-repo-path>
```

## Non-Negotiable Constraints
- **Zero Placeholders**: No `TODO`, `FIXME`, `<REPLACE_ME>`, or generic filler content.
- **Evidence-Based**: All generated facts must be derived from actual repository files.
- **Source of Truth Reference**: Every generated artifact must reference `.github/context/digital-twin.md`.
- **Zero Plaintext Secrets**: No credentials, tokens, or private keys committed.

