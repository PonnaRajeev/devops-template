# Harness Standards

## Repository Scope

Harness configuration is generated only when evidence or an explicit request identifies Harness.

## Required Structure

- `harness/pipelines/`
- `harness/services/`
- `harness/environments/`
- `harness/infrastructure/`
- `harness/templates/`
- `harness/connectors/`
- `harness/delegates/`
- `harness/policies/`
- `harness/rbac/`

## Required Pipeline Properties

- Immutable artifact reference.
- Read-only default permissions.
- Validation and security stages before deployment.
- Environment approval where required.
- Deployment health verification.
- Reversible rollback.
- Audit and notification metadata.

## Security

- Secret references only.
- Separate validation credentials from deployment credentials.
- Least-privilege connector roles and Harness RBAC.
- No untrusted pull request write access or deployment secrets.

## Quality Gates

- YAML or Harness configuration validates.
- Pipeline dependencies and approvals are complete.
- Resolver values are repository-safe.
- No credentials or private identifiers are committed.
