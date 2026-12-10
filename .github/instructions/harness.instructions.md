---
applyTo: "**/{harness,Harness,pipelines,services,environments,infrastructure,templates,connectors,delegates,policies,rbac}/**"
---
# Harness Instruction

## Repository-specific guidance
- Generate Harness configuration only when the target repository identifies Harness or the user explicitly requests Harness.
- Do not assume Harness SaaS or Harness Self-Managed. Record account, organization, project, delegate, and connector details as repository-safe identifiers or references.
- Use [Harness platform standards](../../.ai/standards/harness-standards.md) and [security standards](../../.ai/standards/security-standards.md).

## Accepted patterns
- Separate Harness pipelines, services, environments, infrastructure definitions, templates, connectors, delegates, and RBAC into reviewable files.
- Reference secrets through Harness secret managers or approved secret references.
- Use immutable artifact versions or digests.
- Include approval, verification, rollback, audit, and notification stages.
- Pin Harness templates, scripts, and plugin versions where supported.

## Prohibited patterns
- Harness account credentials, API keys, delegate tokens, private keys, or secret values in source.
- Broad organization, project, account, or cluster RBAC.
- Production auto-deployment from untrusted pull requests.
- Invented account IDs, organization IDs, project IDs, cluster names, or connector names.
- Application code or application framework changes.

## Quality gates
- YAML renders or validates with the available Harness or repository tooling.
- Pipeline stages and dependencies are explicit.
- Secret references exist and are not resolved values.
- Delegates and connectors use least privilege.
- Approval and rollback behavior are documented and testable.
