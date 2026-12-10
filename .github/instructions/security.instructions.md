---
instruction: Security & Zero Trust Standards
source-of-truth: .github/context/security-architecture.md
---

# Security Instructions

1. **Zero Secrets in Source**: Committing passwords, API tokens, private keys, or credentials will immediately fail CI/CD gates.
2. **Least Privilege**:
   - ServiceAccounts must not automount API tokens unless explicitly required.
   - Container securityContext must drop all capabilities (`drop: ["ALL"]`).
3. **Immutable Pinning**: Pin third-party GitHub Actions to 40-character commit SHAs and container images to sha256 digests.
