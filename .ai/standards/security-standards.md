# Security Standards

## Baseline

No security architecture is evidenced. Every newly deployable component must establish least privilege, secrets handling, dependency controls, and review gates.

## Required Controls

- Short-lived credentials or approved secret-store integration.
- Least-privilege identities for people, services, builds, and deployments.
- Explicit CI workflow permissions.
- Immutable third-party action and dependency revisions.
- Secret masking and prohibited secret values in source/control planes.
- Separation of untrusted pull requests from deployment secrets.
- Dependency, source, infrastructure, and artifact scanning appropriate to the stack.
- Security review for authentication, authorization, cryptography, state, or privileged changes.

## Prohibited

- Secrets in source, generated plans, state, logs, or browser bundles.
- Long-lived cloud credentials used only for convenience.
- Broad wildcard IAM or network rules without requirement and approval.
- Disabled security verification or controls.
- Suppressed findings without owner and time-bounded risk acceptance.

## Quality Gates

- Secret scan and relevant security checks pass.
- Privilege changes have review evidence.
- Dependencies and actions are pinned and assessed.
- Residual risks are documented.
