# Harness Platform Skill

## Purpose
Design and implement Harness pipelines and platform-delivery assets for a discovered target repository.

## Trigger Conditions
- Harness configuration is present or explicitly requested.
- CI/CD promotion, environment, delegate, connector, RBAC, or policy work is required.
- Infrastructure deployment is routed through Harness.

## Inputs
- Target repository path.
- Harness account context, organization/project identifiers, delegate model, target runtime, registries, and environments.
- Existing pipeline, service, environment, and infrastructure definitions.
- Repository context and Harness/platform/security instructions.

## Outputs
- Harness YAML or templates.
- Platform configuration and IaC.
- Secret references without secret values.
- Approval, verification, rollback, and audit behavior.
- Validation and residual-risk report.

## Rules
- Invent no Harness account, organization, project, connector, delegate, cluster, or environment.
- Separate untrusted pull-request validation from deployment credentials.
- Use least-privilege RBAC and scoped connector roles.
- Do not create application code or application test suites.
- Never commit credentials or resolved secrets.

## Examples
- Create a pipeline with build validation, artifact publication, security scan, approval, deployment, health verification, and rollback stages.
- Add a Kubernetes infrastructure definition that references an existing Harness connector and secret-safe cluster configuration.

## Validation Checklist
- [ ] Harness scope and target platform are confirmed.
- [ ] Pipeline stages and approvals are explicit.
- [ ] Secret references contain no values.
- [ ] IAM/RBAC/network access is least privilege.
- [ ] Preview or Harness validation passes.
