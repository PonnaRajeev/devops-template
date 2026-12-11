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

## Target Deployment Options & Selection Gate
Before creating an implementation and deployment plan with `/plan`, the engineer must study the options evaluated in:
- [Deployment Options Matrix](../deployment-options/deployment-options-matrix.md)
- [Target Environment Selection](../deployment-options/target-environment-selection.md)

Supported environments evaluated for this repository:
- **Azure Static Web Apps (`azure-static-web-apps`)**: Global edge distribution, zero server maintenance, built-in PR previews, lowest TCO ($0-$9/mo).
- **Azure Container Apps (`azure-container-apps`)**: Serverless managed containers with scale-to-zero, ideal for running containerized Node server and healthchecks.
- **Enterprise Kubernetes (`kubernetes-aks`)**: Enterprise cluster orchestration utilizing existing `k8s/` manifests and PodDisruptionBudgets.
- **AWS S3 + CloudFront (`aws-cloudfront-s3`)**: AWS-native static edge distribution alternative.

## Deployment References
- [Architecture Digital Twin](digital-twin.md)
- [Deployment Topology Diagram](../diagrams/deployment-topology.mmd)
- [DevOps Orchestration Workflow](../workflows/devops-orchestration.yaml)
