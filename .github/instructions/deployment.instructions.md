---
instruction: Deployment & Delivery Standards
source-of-truth: .github/context/deployment-architecture.md
---

# Deployment Instructions

1. **Zero-Downtime Updates**: Deployments must utilize RollingUpdate with `maxSurge: 1` and `maxUnavailable: 0`.
2. **Promotion Pipeline**: Changes must advance sequentially: Development -> Staging -> Production.
3. **Approval Gates**: Production promotions require explicit Platform Lead review and approval.
4. **Automated Rollback**: Any probe failure during verification must immediately trigger automated rollback.
