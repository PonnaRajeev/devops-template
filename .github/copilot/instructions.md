# Architecture-Driven DevOps Engineering Instructions

## Source of Truth

1. The **Architecture Digital Twin** at [.github/context/digital-twin.md](../context/digital-twin.md) is the authoritative single source of truth for all decisions and generated artifacts.
2. Repository evidence always wins over generic guidance. All architecture, infrastructure, runtime, deployment, security, data flow, network, and dependency context must be grounded in verified repository artifacts.
3. Every engineering change must follow the strict 4-phase DevOps lifecycle:
   `/plan` → `/tasks` → `/implement` → `/review`
4. Never generate or permit placeholders (`TODO`, `FIXME`, `<REPLACE_ME>`, etc.). All outputs must be concrete and production-ready.
5. Zero Secrets: Never commit passwords, API tokens, private keys, or environment files. All credentials must be externalized.

## Context Hierarchy
- [Master Digital Twin](../context/digital-twin.md)
- [System Architecture](../context/system-architecture.md)
- [Infrastructure Topology](../context/infrastructure-topology.md)
- [Runtime Architecture](../context/runtime-architecture.md)
- [Deployment Architecture](../context/deployment-architecture.md)
- [Security Architecture](../context/security-architecture.md)
- [Data Flows](../context/data-flows.md)
- [Network Flows](../context/network-flows.md)
- [Service Dependencies](../context/service-dependencies.md)
- [Platform Architecture](../context/platform-architecture.md)

## Core Workflow Commands
- **/plan**: [Command](../commands/plan.md) | [Skill](../skills/plan/SKILL.md)
- **/tasks**: [Command](../commands/tasks.md) | [Skill](../skills/tasks/SKILL.md)
- **/implement**: [Command](../commands/implement.md) | [Skill](../skills/implement/SKILL.md)
- **/review**: [Command](../commands/review.md) | [Skill](../skills/review/SKILL.md)
- **/devops-create**: [Command](../commands/devops-create.md) | [Skill](../skills/devops-create/SKILL.md)

## Platform Coding Standards

- Make the smallest complete, reversible change.
- Use clear names and keep functions, modules, and workflows focused.
- Add no dependency until its purpose and maintenance status are justified.
- Pin providers, Harness templates, actions, dependencies, and toolchains to reviewed versions.
- Keep configuration explicit and environment-agnostic. Document required variables.
- Never commit secrets, private keys, credentials, or environment dumps.
- Preserve backward compatibility unless an infrastructure migration and rollback plan is included.
- Update runbooks and platform documentation with behavior changes.

## Review Standards

- Explain tradeoffs for non-obvious decisions.
- Separate behavior changes from formatting-only changes.
- Add an evidence link or command result for validation.
- Call out assumptions and unresolved unknowns.
- Reject broad, speculative, or unrelated edits.
- Treat generated infrastructure or automation changes as deployable code.

## Validation Requirements

- Run the smallest relevant test first, then the broader suite affected by the change.
- Use existing Harness, IaC, container, and policy validation tools once present.
- Cover approval, promotion, failure, health, and rollback behavior.
- Test IaC with syntax/format checks and plans or previews. Never claim a deployment is verified from a plan alone.
- Record commands and outcomes, and report any test gaps.

## Security Requirements

- Apply least privilege to code, identities, actions, build jobs, and deployments.
- Use short-lived credentials and approved secret stores.
- Pin third-party CI actions to immutable revisions.
- Set explicit workflow permissions.
- Scan dependencies and artifacts where a supported tool exists.
- Prevent untrusted pull requests from receiving write credentials or deployment secrets.
- Stop and report when secrets or high-impact permissions are required.

## Architecture Standards

- Prefer explicit boundaries and minimal coupling.
- Do not introduce Kubernetes, Terraform, a database, or a cloud provider solely for illustration.
- Add an architecture decision record for choices that are difficult or expensive to reverse.
- Every Harness pipeline and infrastructure component needs an owner, purpose, interfaces, dependencies, and failure behavior.

## Documentation Standards

- Keep README and framework documents executable and internally consistent.
- Use repository-relative links in Markdown.
- Record assumptions when evidence is unavailable.
- Replace placeholder guidance before declaring a capability production-ready.
- Update the knowledge graph and automation index for systems or framework components that change.
