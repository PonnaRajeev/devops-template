---
context: Security Architecture
parent: .github/context/digital-twin.md
---

# Security Architecture: devops-template

## Zero Trust Security Controls
- Non-root container execution (dropped capabilities: ALL, read-only root where applicable)
- Explicit least-privilege ServiceAccount with automountServiceAccountToken: false
- Secret externalization (zero secrets, tokens, or credentials stored in repository source)
- Immutable 40-character commit SHA & cryptographic digest pinning across actions and images
- Boundary network policies restricting ingress and egress traffic

## Discovered Security Controls


## Regulatory & Standards Mapping
- **Standard**: NIST SP 800-204, CIS Kubernetes Benchmark, OWASP Top 10
- **Supply Chain Security**: Immutable commit SHAs, pinned container digests, and automated vulnerability scanning.
- **Identity & Access**: Least-privilege roles, RBAC separation, and non-privileged execution contexts.

## Security References
- [Architecture Digital Twin](digital-twin.md)
- [Security Instructions](../instructions/security.instructions.md)
