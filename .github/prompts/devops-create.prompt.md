---
description: Discover a repository and create Harness and platform delivery infrastructure
argument-hint: Target repository path
---

# /devops-create

Create only Harness and platform-delivery assets for the repository path supplied after this command.

Do not create application code, application frameworks, product feature agents, API implementations, database applications, frontend or backend code, or application-level test suites. If the target repository contains application code, inventory it only to derive deployment inputs.

## Input

Treat the text after `/devops-create` as the target repository path. Accept an absolute Windows path, an absolute POSIX path, or a path relative to the current workspace.

For example:

```text
/devops-create C:\Work\my-service
/devops-create ../my-service
/devops-create /workspace/my-service
```

If no path is supplied, stop and request it. Never assume that the current repository is the target if a path was requested.

## Required Reading

Before editing, read:

- [repository-wide Copilot instructions](../copilot/instructions.md)
- [architecture instructions](../instructions/architecture.instructions.md)
- [security instructions](../instructions/security.instructions.md)
- [deployment instructions](../instructions/deployment.instructions.md)
- [infrastructure instructions](../instructions/infrastructure.instructions.md)
- [IaC instructions](../instructions/iac.instructions.md)
- [observability instructions](../instructions/observability.instructions.md)
- [documentation instructions](../instructions/documentation.instructions.md)
- [repository context](../../.ai/context/repository-context.md)
- [security standards](../../.ai/standards/security-standards.md)

## Execution Workflow

1. Resolve and validate the target path. Confirm that it is a Git repository or a directory containing source code. Do not scan outside it.
2. Inventory container files, build artifacts, IaC, Kubernetes manifests, Helm charts, Harness configuration, CI/CD workflows, deployment files, cloud configuration, identity configuration, networking, secrets references, registries, observability configuration, and environment definitions.
3. Identify only platform-delivery facts: artifact format, target infrastructure, cloud provider, Kubernetes or VM platform, registries, environments, deployment model, Harness account/project/org context, connectors, delegates, service dependencies, secrets, IAM/RBAC, rollback model, and observability.
4. Separate repository facts from assumptions. Prefer source evidence over generic references. Add unknowns explicitly rather than filling gaps with invented services or vendors.
5. Analyze the existing repository baseline and write only evidence-based changes. Preserve existing conventions and do not add a technology unless the repository or an explicit requirement justifies it.
6. Generate only these Harness and platform assets inside the target repository:

```text
.ai/
  context/
    repository-context.md
    public-reference-analysis.md
    knowledge-graph.md
  standards/
    platform-security-standards.md
    harness-standards.md
    infrastructure-standards.md
    deployment-standards.md
    observability-standards.md
  templates/
  runbooks/
  knowledge-base/
  index.md

.github/
  copilot/instructions.md
  instructions/
    harness.instructions.md
    platform.instructions.md
    deployment.instructions.md
    infrastructure.instructions.md
    iac.instructions.md
    security.instructions.md
    observability.instructions.md
  prompts/
    devops-create.prompt.md
  agents/
    harness-platform-agent.md
    devops-agent.md
    security-engineer-agent.md
    sre-agent.md

.skills/
  harness-platform/
  infrastructure/
  security-review/
  incident-response/

harness/
  pipelines/
  services/
  environments/
  infrastructure/
  templates/
  connectors/
  delegates/
  policies/
  rbac/

README.md or README update
```

7. Generate repository-specific Harness and platform content:
   - repository context containing confirmed platform, infrastructure, CI/CD, security, and operational findings;
   - repository-wide Copilot instructions restricted to Harness and platform engineering;
   - Harness pipeline, service, environment, infrastructure-definition, template, connector, delegate, policy, and RBAC definitions that match confirmed evidence;
   - CI/CD stages for validation, artifact build/publish, security scans, environment promotion, approval, deployment, verification, rollback, and audit;
   - platform instructions and standards for the discovered provider and runtime;
   - IaC modules or templates only for the identified infrastructure platform;
   - observability, secret-reference, identity, network, and rollback configuration where evidence supports them;
   - deployment runbooks and incident runbooks for platform operations;
   - skills and agents limited to Harness, DevOps, infrastructure, security, and SRE work.

8. Generate or improve only concrete platform-delivery implementation:
   - Harness YAML only for discovered or explicitly requested Harness capabilities;
   - do not assume Harness SaaS, Self-Managed, a delegate strategy, a provider, or a runtime unless repository evidence or the request identifies it;
   - delegate and connector definitions must use secret references and placeholders for external identifiers, never credentials;
   - RBAC and policy rules must follow least privilege and explicit approval;
   - Docker/container configuration only when containerization is evidenced or explicitly requested;
   - IaC only for the identified infrastructure platform and only through reviewed modules or templates;
   - Kubernetes or Helm files only when Kubernetes evidence or an approved requirement exists;
   - environment promotion, immutable artifacts, approval gates, rollback, dependency scanning, artifact scanning, secret scanning, and signed provenance where supported;
   - observability configuration linked to deployment health and operational runbooks;
   - deployment and disaster-recovery documentation tied to actual infrastructure components.

9. Apply security controls:
   - set read-only workflow permissions by default;
   - pin third-party CI actions and dependencies;
   - prevent untrusted pull requests from receiving write permissions or deployment secrets;
   - use secret stores and short-lived credentials;
   - never commit `.env`, private keys, credentials, state containing secrets, or generated secret-bearing build output;
   - use least privilege for identities, network paths, IAM, RBAC, and service accounts;
   - scan dependencies and artifacts and report documented exceptions;
   - add threat or abuse-case coverage for authentication, deployment, and privileged paths.

10. Validate the generated result:
    - run existing format, lint, IaC, policy, container, Harness, pipeline, and workflow validation commands that exist;
    - do not run production apply or deployment;
    - use preview, plan, render, or local test modes when available;
    - verify every prompt references Harness/platform instructions;
    - verify every agent references applicable platform skills;
    - verify every skill references repository context;
    - verify all repository-relative Markdown links resolve;
    - verify no duplicate or application-development guidance conflicts with the Harness/platform scope;
    - verify no placeholder remains in implemented production-facing files;
    - report every validation command and its outcome.

11. Update indexes and links:
    - update `.ai/index.md`;
    - update `.ai/context/knowledge-graph.md`;
    - update or create `AGENTS.md`;
    - update `README.md` with discovered purpose and a framework/operations section;
    - use actual repository-relative paths.

## Success Criteria

- The target repository path is resolved correctly and no unrelated repository is scanned or edited.
- All generated files reflect verified Harness/platform evidence.
- Infrastructure and delivery assets are concrete only for identified platforms.
- The framework is internally linked and contains no application-development guidance.
- Agents, prompts, instructions, skills, standards, and indexes are limited to Harness and platform engineering.
- No secrets or high-privilege credentials are introduced.
- Validation evidence is complete and limitations are explicit.
- The final response lists the target path, directory structure created or updated, key assumptions, validations, and remaining recommended decisions.
