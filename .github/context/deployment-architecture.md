---
context: Deployment Architecture
parent: .github/context/digital-twin.md
---

# Deployment Architecture: devops-template

## Deployment Strategy
- **Strategy Type**: Zero-Downtime Rolling Update (maxSurge: 1, maxUnavailable: 0)
- **Target Environments**: Development -> Staging -> Production
- **Promotion Gate**: Mandatory Platform Engineering approval gate prior to Production promotion
- **Rollback Strategy**: Automated health-probe driven rollback on HTTP 5xx or probe threshold failures

## Delivery Pipeline Stages
- Stage 1: Validation (Linting, TypeScript compilation, Unit & Integration tests)
- Stage 2: Artifact Construction (Multi-stage container build with digest pinning)
- Stage 3: Security & Vulnerability Analysis (Trivy container scan, Policy verification)
- Stage 4: Development Environment Deployment & Health Verification
- Stage 5: Staging Environment Deployment & E2E Validation
- Stage 6: Platform Lead Approval Gate
- Stage 7: Production Canary / Rolling Deployment with Automated Rollback Guard

## Deployment References
- [Architecture Digital Twin](digital-twin.md)
- [Deployment Topology Diagram](../diagrams/deployment-topology.mmd)
- [DevOps Orchestration Workflow](../workflows/devops-orchestration.yaml)
