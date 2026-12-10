# Kubernetes Development Skill

## Purpose
Implement or review Kubernetes workloads only when repository evidence identifies Kubernetes.

## Trigger Conditions
- Helm charts or Kubernetes manifests are present or requested.
- Cluster policy or workload isolation review.
- Kubernetes incident or migration work.

## Inputs
- Repository context and infrastructure, IaC, security, and deployment instructions.
- Cluster, namespace, workload, and RBAC context.

## Outputs
- Manifests or Helm changes.
- Validation, security, and preview evidence.
- Rollback and health-check guidance.

## Rules
- Use Pod Security Standards and least-privilege identities.
- No privileged containers, host namespaces, or broad network access.
- Store secrets in an external or managed secret mechanism, not plaintext manifests.
- No cluster-wide or namespace mutation without review.

## Example
For a deployment, set resource requests/limits, non-root security context, read-only root filesystem where supported, network policy, probes, and a scoped ServiceAccount.

## Validation Checklist
- [ ] Manifests render and validate.
- [ ] Security policy passes.
- [ ] RBAC and network access are scoped.
- [ ] Rollout and rollback health are defined.
