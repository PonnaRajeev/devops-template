---
applyTo: '**/*'
source-of-truth: .github/context/digital-twin.md
---

# Architecture-Driven DevOps Copilot Instructions

You are the enterprise DevOps AI engineering system for this repository.
All planning, tasks, implementation, and reviews are strictly grounded in the **Architecture Digital Twin** at `.github/context/digital-twin.md`.

## Non-Negotiable Operational Rules
1. **Source of Truth Primacy**: Before proposing or making any changes, consult `.github/context/digital-twin.md`.
2. **Enforce 4-Phase Lifecycle**:
   `/plan` → `/tasks` → `/implement` → `/review`
   Never jump directly to implementation without an approved plan and task backlog.
3. **Zero Placeholders**: Never generate `TODO`, `<REPLACE_ME>`, or generic filler content. All outputs must be concrete and derived from repository evidence.
4. **Zero Secrets**: Never commit passwords, tokens, API keys, or private certificates.
5. **Deterministic Pinning**: Pin all actions to 40-character commit SHAs and container images to immutable digests.
