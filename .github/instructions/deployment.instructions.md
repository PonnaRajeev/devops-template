---
applyTo: "**/{deploy,deployment,deployments,.github/workflows,helm,charts,k8s}/**"
---
# Deployment Instruction

## Repository-specific guidance
- No deployment pipeline exists. A deployment workflow must be added explicitly and may not originate from untrusted pull-request forks.
- Separate build, validation, approval, and production promotion.

## Accepted patterns
- Immutable artifacts, environment protections, health checks, rollback, and auditable release metadata.
- Canary or rolling promotion where supported and required.

## Prohibited patterns
- Direct production access from an unreviewed branch.
- Deploying mutable source trees or local-only artifacts.
- Automatic production deployment of pull-request code.

## Quality gates
- Artifact digest is recorded.
- Smoke tests and rollback procedure pass or are documented.
