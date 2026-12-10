---
instruction: Infrastructure & Kubernetes Standards
source-of-truth: .github/context/infrastructure-topology.md
---

# Infrastructure Instructions

1. **Kubernetes Standards**:
   - All deployments must define explicit `resources.limits` and `resources.requests`.
   - Workloads must configure both `livenessProbe` and `readinessProbe`.
   - Include `PodDisruptionBudget` for multi-replica services.
2. **Container Standards**:
   - Multi-stage builds targeting minimal base images (e.g. Alpine, distroless).
   - Mandatory non-root user execution (`USER node` or non-root UID).
   - Never commit secrets, credentials, or `.env` files to image layers.
