---
instruction: Deployment & Delivery Standards
source-of-truth: .github/context/deployment-architecture.md
---

# Deployment Instructions

1. **Target Environment First**: Deployment configuration must match the confirmed environment in `.github/context/environment-profile.md`. Do not author platform-specific manifests before that profile exists.
2. **Zero-Downtime Updates**: Deployments must utilize RollingUpdate with `maxSurge: 1` and `maxUnavailable: 0` (or the platform-native zero-downtime equivalent).
3. **Promotion Pipeline**: Changes must advance sequentially: Development -> Staging -> Production.
4. **Approval Gates**: Production promotions require explicit Platform Lead review and approval.
5. **Automated Rollback**: Any probe failure during verification must immediately trigger automated rollback.
