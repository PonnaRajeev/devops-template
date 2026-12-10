---
name: devops-create
description: Discover a target repository and create only its Harness and platform infrastructure, delivery pipelines, security controls, and operations assets. Use when asked to bootstrap or update Harness and platform engineering for a repository.
argument-hint: <repository-path>
user-invocable: true
disable-model-invocation: true
---

# Create Harness and Platform Assets

Create only Harness and platform-delivery assets for the target repository path supplied with `/devops-create`.

Do not create application code, application frameworks, product feature agents, API implementations, database applications, frontend or backend code, or application-level test suites. If the target repository contains application code, inventory it only to derive delivery inputs.

## Input

Treat the text after `/devops-create` as the target repository path. Accept an absolute Windows path, an absolute POSIX path, or a path relative to the current workspace.

Examples:

```text
/devops-create C:\Work\my-service
/devops-create ../my-service
/devops-create /workspace/my-service
```

If no path is supplied, ask for it. Never assume that the current repository is the target when a path was requested.

## Workflow

1. Resolve and validate the target path. Confirm it is a Git repository or a directory containing source code. Do not scan outside it.
2. Read its existing Copilot instructions, `AGENTS.md`, README, and platform-specific documentation before editing.
3. Inventory only platform-delivery evidence: container and build artifacts, IaC, Kubernetes manifests, Helm charts, Harness configuration, CI/CD workflows, deployment files, cloud configuration, identities, networking, secret references, registries, observability, and environment definitions.
4. Record confirmed platform facts: artifact format, infrastructure target, cloud provider, Kubernetes or VM platform, registries, environments, deployment model, Harness account/project/org context, connectors, delegates, service dependencies, identity/RBAC, rollback model, and observability.
5. Separate repository facts from assumptions. Never invent Harness identifiers, providers, runtimes, services, networks, or credentials.
6. Create only relevant platform assets. Suggested structure; include only directories supported by evidence:

   ```text
   .ai/context/
     repository-context.md
     knowledge-graph.md
   .ai/standards/
     harness-standards.md
     platform-security-standards.md
     infrastructure-standards.md
     deployment-standards.md
     observability-standards.md
   .ai/runbooks/
   .ai/knowledge-base/
   .ai/index.md
   .github/copilot-instructions.md
   .github/instructions/
     harness.instructions.md
     platform.instructions.md
     deployment.instructions.md
     infrastructure.instructions.md
     iac.instructions.md
     security.instructions.md
     observability.instructions.md
   .github/agents/
     harness-platform-agent.md
     devops-agent.md
     security-engineer-agent.md
     sre-agent.md
   .github/skills/
     <relevant-platform-skill>/SKILL.md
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
   README.md
   ```

7. Generate or update repository-specific Harness/platform resources:
   - Harness pipelines, services, environments, infrastructure definitions, templates, connectors, delegates, policies, and RBAC, only where supported by evidence;
   - validation, artifact publication, security scans, promotion, approval, deployment, health verification, rollback, and audit stages;
   - IaC only for the identified infrastructure platform;
   - Kubernetes or Helm configuration only when Kubernetes is identified;
   - observability, secrets references, identity, network, and rollback configuration where evidence supports them;
   - platform runbooks and knowledge-base records for discovered operations.
8. Apply security controls:
   - least-privilege identities, connectors, delegates, cloud roles, RBAC, and network access;
   - short-lived credentials and approved secret-manager references;
   - no credentials, delegate tokens, private keys, `.env`, or resolved secret values in source;
   - isolate untrusted pull requests from deployment credentials;
   - use immutable artifacts, approvals, audit trails, and pinned dependencies or plugins where supported.
9. Validate using existing repository tools:
   - run relevant format, YAML/Harness, IaC, policy, container, and pipeline validation;
   - use plans, previews, renders, or local tests;
   - never run a production apply or deployment;
   - verify references, indexes, secret-safe configuration, and repository-relative Markdown links;
   - report commands, results, unknowns, and unsupported checks.
10. Update `.ai/index.md`, `.ai/context/knowledge-graph.md`, and README platform guidance. Preserve unrelated files and existing conventions.

## Do Not

- Create or change application source, API, database, frontend, or backend implementation.
- Create application-level test suites or general software development prompts.
- Select Harness SaaS versus Self-Managed, cloud, Kubernetes, Terraform, or a delegate model without repository evidence or explicit direction.
- Invent account IDs, org/project IDs, connector names, cluster names, or environment identifiers.
- Apply infrastructure or deploy to any environment.

## Completion Report

Report the target path, Harness/platform files created or updated, verified facts and assumptions, validation commands and outcomes, and any access or design decisions still required.
