---
command: review
description: Perform multi-dimensional architectural, security, reliability, scalability, and operational readiness reviews.
workflow-stage: 4
prerequisite-stage: /implement
source-of-truth: .github/context/digital-twin.md
---

# Command: /review

## Purpose
Conduct an exhaustive, 8-dimensional production readiness review of implemented changes before promotion or merge.

## Review Dimensions
1. **Architecture Conformance**: Verifies alignment with `.github/context/system-architecture.md`.
2. **Infrastructure Integrity**: Checks Kubernetes manifests, IaC, and resource limits.
3. **Security & Zero Trust**: Scans for secrets, unpinned digests, root execution, and network policies.
4. **Reliability & Resilience**: Evaluates health probes, PodDisruptionBudgets, and failure recovery.
5. **Scalability**: Evaluates horizontal scaling, memory/CPU allocations, and bottlenecks.
6. **Performance**: Validates bundle size, response latency, and caching strategies.
7. **Operational Readiness (ORR)**: Verifies runbooks, logging, metrics, and alertability.
8. **Deployment Readiness**: Validates rolling update configuration, health verification, and rollback automation.

## Output Specifications
Generate a review verdict in `.github/reviews/<change-name>.review.md`:
- Findings categorized by severity (Critical, High, Medium, Low)
- Recommendations
- Risk assessment
- Final Approval Status: `APPROVED` | `CHANGES_REQUESTED` | `REJECTED`
