---
context: System Architecture
parent: .github/context/digital-twin.md
---

# System Architecture: devops-template

## Architectural Baseline
The system is structured as an enterprise-grade service engineered for high reliability, strict security isolation, and predictable cloud-native deployment.

## Core Architecture Components
### 1.1 Core Application Service
- **Functional Scope**: Primary application service (YAML, JavaScript; Enterprise Platform)
- **Mapped Source Evidence**:
  - `framework-core`
  - `scripts/devops-create.mjs`

### 1.2 Container Runtime & Packaging
- **Functional Scope**: Multi-stage OCI compliant containerization with least-privilege security contexts
- **Mapped Source Evidence**:


### 1.3 Workload Orchestration Layer
- **Functional Scope**: Declarative Kubernetes workloads, services, ingress, and disruption budgets
- **Mapped Source Evidence**:


### 1.4 Continuous Delivery & Pipeline Automation
- **Functional Scope**: Harness NextGen and GitHub Actions pipelines enforcing automated testing, security scanning, and staged promotion
- **Mapped Source Evidence**:
  - `.github/workflows/architecture-validation.yaml`
  - `.github/workflows/deploy-azure-swa.yaml`
  - `.github/workflows/devops-orchestration.yaml`

### 1.5 AI Engineering & Governance Orchestrator
- **Functional Scope**: Architecture-driven command loop (/plan -> /tasks -> /implement -> /review) grounded in this Digital Twin
- **Mapped Source Evidence**:
  - `.github/commands/`
  - `.github/prompts/`
  - `.github/skills/`
  - `.github/agents/`


## Module Interactions
- **Client Tier**: Interacts with the service via secure HTTP/HTTPS interfaces.
- **Application Tier**: Executes application logic, route resolution, and configuration injection.
- **Infrastructure Tier**: Hosts containerized workloads on Kubernetes with managed pod scheduling and resource guarantees.
- **Automation Tier**: Governed by GitHub Actions workflows, Harness pipelines, and Copilot AI agents.

## Architecture References
- [Architecture Digital Twin](digital-twin.md)
- [System Architecture Diagram](../diagrams/system-architecture.mmd)
