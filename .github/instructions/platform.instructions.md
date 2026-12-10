---
applyTo: "**/{infra,infrastructure,platform,terraform,modules,kubernetes,helm,charts,cloud,iam,rbac,network,networking}/**"
---
# Platform Instruction

## Repository-specific guidance
- Start from repository evidence and [repository context](../../.ai/context/repository-context.md).
- Do not introduce a cloud, Kubernetes, Terraform, registry, or network platform without evidence or an explicit requirement.
- Keep platform configuration separate from application source.

## Accepted patterns
- Immutable infrastructure, explicit state boundaries, least-privilege identity, environment separation, drift detection, and rollback.
- Typed IaC inputs and outputs, pinned providers, and remote state encryption and locking.
- Kubernetes workload isolation, network policy, RBAC, and non-privileged defaults where applicable.
- Harness delegates and connectors with scoped credentials and network access.

## Prohibited patterns
- Manual-only production changes.
- Public exposure or broad IAM, network, RBAC, or cluster-admin permissions without approval.
- Credentials, state containing secrets, or production identifiers in source.
- Thin infrastructure wrappers or hidden cross-module dependencies.
- Application code changes.

## Quality gates
- Format, syntax, validation, policy, security, and preview checks pass or are explicitly unavailable.
- Plans identify replacement or destruction.
- State access, identity, network, rollback, and ownership are documented.
