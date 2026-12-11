---
selected_environment: azure-static-web-apps # Options: azure-static-web-apps | azure-container-apps | kubernetes-aks | aws-cloudfront-s3
environment_tier: production       # Options: development | staging | production
target_region: eastus2             # Cloud region
decision_status: CONFIRMED         # Options: PENDING_CONFIRMATION | CONFIRMED
selected_by: Platform Lead
date_selected: 2026-12-11
business_justification: "Best fit for modern web architectures: global edge distribution, zero server maintenance, and lowest total cost of ownership."
---

# Target Environment Selection & Declaration: devops-template

## Overview
This document records the confirmed target deployment environment for **`devops-template`**.
All subsequent planning (`/plan`), task decomposition (`/tasks`), implementation (`/implement`), and reviews (`/review`) will be strictly grounded in this selection.

## Confirmed Environment Details
- **Selected Environment Key**: `azure-static-web-apps`
- **Target Platform**: `Azure Static Web Apps (SWA)`
- **Deployment Tier**: `Production`
- **Target Cloud Region**: `eastus2` (Default Enterprise Region)
- **Decision Status**: `CONFIRMED`
- **Business & Technical Justification**:
  > Best fit for modern web architectures: global edge distribution, zero server maintenance, and lowest total cost of ownership.

---

## Alternative Available Environments
If you wish to change your target deployment environment, update the frontmatter of this file with one of the following keys:

| Environment Key | Platform / Service | Primary Fit Rationale | Estimated Monthly Cost |
|---|---|---|---|
| `azure-static-web-apps` | Azure Static Web Apps | Optimal for React/Vite SPAs with global CDN and zero server maintenance | $0 - $9 / month |
| `azure-container-apps` | Azure Container Apps | Ideal for running `server.mjs` / `Dockerfile` with scale-to-zero and low ops | $0 - $25 / month |
| `kubernetes-aks` | Azure AKS / Enterprise K8s | Required for existing `k8s/` manifests, multi-tenant clusters, and PDBs | $70 - $200+ / month |
| `aws-cloudfront-s3` | AWS S3 + CloudFront | AWS-native edge distribution for organizations standardized on AWS | $1 - $10 / month |

---

## How to Proceed to /plan

You can now trigger the architecture-driven planning phase:

```bash
# Uses the environment declared in this file:
/plan

# Or override explicitly via CLI:
/plan target-env: azure-static-web-apps
```

The **/plan** command will read this declaration and formulate:
1. Target platform architecture and manifest requirements.
2. Platform-specific security controls (TLS, Managed Identity, WAF, Secret Stores).
3. Scalability, auto-scaling thresholds, and resource allocations.
4. FinOps cost projections and budget guardrails.
5. Environment-specific CI/CD promotion stages and automated health verification.
6. Automated rollback protocols for the target platform.
