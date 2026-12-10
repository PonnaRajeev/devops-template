---
applyTo: "**/*"
---
# Security Instruction

## Repository-specific guidance
- No secrets or security baseline exist in the repository. Every implementation must add one appropriate to the selected platform.
- Never commit credentials, private keys, `.env` files, state containing secrets, or build output containing secrets.
- Review changes against [security standards](../../.ai/standards/security-standards.md).

## Accepted patterns
- Least privilege, short-lived credentials, secret stores, signed/artifact provenance, branch protections, and explicit workflow permissions.
- Pin CI actions and dependencies to reviewed immutable versions.
- Mask or reject sensitive log values.

## Prohibited patterns
- Long-lived cloud credentials in source or GitHub secrets without an exceptional approved mechanism.
- `pull_request_target` with untrusted checkout and write credentials.
- Disabled TLS verification, permissive CORS, or overly broad IAM to accelerate delivery.
- Security findings intentionally suppressed without documented risk acceptance.

## Quality gates
- Dependency and artifact scans pass or have documented exceptions.
- Secrets are absent from source and logs.
- Privileged paths have threat or abuse-case coverage.
