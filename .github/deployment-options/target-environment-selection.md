---
selected_environment: azure-static-web-apps # Options: azure-static-web-apps | azure-container-apps | kubernetes-aks | kubernetes-eks | kubernetes-gke | aws-cloudfront-s3 | aws-ecs-fargate | gcp-cloud-run | azure-app-service
environment_tier: production       # Options: development | staging | production
target_region: eastus2             # Cloud region
decision_status: PENDING_CONFIRMATION # Options: PENDING_CONFIRMATION | CONFIRMED
selected_by: PENDING_USER_DECISION
date_selected: PENDING
business_justification: "Best fit for modern web architectures: global edge distribution, zero server maintenance, and lowest total cost of ownership."
---

# Target Environment Selection & Declaration: devops-template

## Overview
This document records the deployment-options study and the target deployment environment decision for **`devops-template`**.
It is generated in **PENDING_CONFIRMATION** state. You must study the options in
[Deployment Options Matrix](./deployment-options-matrix.md), then record your decision here before planning.

Once `decision_status` is `CONFIRMED`, re-running `/devops-create` regenerates the environment-specific
skills, agents, instructions, prompts, and context (see the [Environment-Aware Regeneration](#environment-aware-regeneration) section).

## Suggested Environment (Awaiting Your Confirmation)
- **Suggested Environment Key**: `azure-static-web-apps`
- **Suggested Platform**: `Azure Static Web Apps (SWA)`
- **Deployment Tier**: `Production` (adjust to development/staging as needed)
- **Target Cloud Region**: `eastus2` (Default Enterprise Region)
- **Decision Status**: `PENDING_CONFIRMATION`
- **Evidence-Based Suggestion Rationale**:
  > Best fit for modern web architectures: global edge distribution, zero server maintenance, and lowest total cost of ownership.

---

## Alternative Available Environments
If you wish to change your target deployment environment, update the frontmatter of this file with one of the following keys:

| Environment Key | Cloud Provider | Architecture & Service | Primary Fit Rationale | Estimated Monthly Cost |
|---|---|---|---|---|
| `azure-static-web-apps` | Microsoft Azure | Global Edge CDN + Optional Backend | Optimal for React/Vite SPAs with global CDN and zero server maintenance | $0 - $9 / month |
| `azure-container-apps` | Microsoft Azure | Serverless Managed Containers (KEDA) | Ideal for running `server.mjs` / `Dockerfile` with scale-to-zero and low ops | $0 - $25 / month |
| `kubernetes-aks` | Microsoft Azure | Enterprise Kubernetes (AKS) | Required for existing `k8s/` manifests, multi-tenant clusters, and PDBs | $70 - $200+ / month |
| `kubernetes-eks` | Amazon Web Services | Enterprise Kubernetes (EKS) | AWS enterprise cluster standard utilizing existing manifests and IRSA | $73 + node compute / mo |
| `kubernetes-gke` | Google Cloud Platform | Enterprise Kubernetes (GKE) | GCP enterprise cluster standard with GKE Autopilot automated nodes | $73 + pod compute / mo |
| `aws-cloudfront-s3` | Amazon Web Services | S3 Bucket + CloudFront Edge CDN | AWS-native edge distribution for static SPAs and frontend builds | $1 - $10 / month |
| `aws-ecs-fargate` | Amazon Web Services | AWS Fargate Serverless Containers | Serverless container execution with ALB ingress and IAM Task Roles | Pay-as-you-go per vCPU/GiB |
| `gcp-cloud-run` | Google Cloud Platform | Serverless Managed Containers | Ultra-fast cold starts, scale-to-zero, and pay-per-request container execution | $0 - $25 / month |
| `azure-app-service` | Microsoft Azure | PaaS Web App / Linux Container | Dedicated PaaS hosting with deployment slot swaps and EasyAuth | $13 - $75+ / month |

---

## How to Confirm and Proceed

1. **Study** the full analysis in [deployment-options-matrix.md](./deployment-options-matrix.md).
2. **Confirm** your choice by editing the frontmatter above:
   ```yaml
   selected_environment: <chosen-key>
   decision_status: CONFIRMED
   selected_by: <your-name-or-role>
   date_selected: <YYYY-MM-DD>
   ```
3. **Regenerate** the environment-specific artifacts for your choice:
   ```bash
   # Phase 2 re-run: reads the confirmed selection and applies environment-aware regeneration:
   node scripts/devops-create.mjs --phase=2 --target="<absolute-path-to-target-repo>"

   # Or force a specific environment without editing this file:
   node scripts/devops-create.mjs --phase=2 --target="<absolute-path-to-target-repo>" --environment=<chosen-key>
   ```
4. **Then** execute the architecture-driven lifecycle:
   ```bash
   /plan      # reads .github/context/environment-profile.md
   /tasks
   /implement
   /review
   ```

## Environment-Aware Regeneration
On a confirmed selection, `/devops-create` regenerates:
- `.github/skills/deploy-<env>/SKILL.md` — platform deployment skill
- `.github/instructions/platform.instructions.md` — platform-specific standards
- `.github/instructions/deployment.instructions.md` — platform-specific delivery standards
- `.github/agents/platform-engineer.agent.md` — platform engineer adjusted to the target
- `.github/agents/sre-observability-engineer.agent.md` — SRE/observability adjusted to the target
- `.github/agents/devsecops-engineer.agent.md` — security controls for the target
- `.github/context/environment-profile.md` — selected environment context (source of truth)
- `.github/validation/environment-readiness.md` — environment readiness verification

The **/plan** command reads the confirmed environment and formulates:
1. Target platform architecture and manifest requirements.
2. Platform-specific security controls (TLS, Managed Identity, WAF, Secret Stores).
3. Scalability, auto-scaling thresholds, and resource allocations.
4. FinOps cost projections and budget guardrails.
5. Environment-specific CI/CD promotion stages and automated health verification.
6. Automated rollback protocols for the target platform.
