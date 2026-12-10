# Harness and Platform Copilot Instructions

## Source of Truth

1. Repository evidence always wins over generic guidance.
2. Read [repository context](../../.ai/context/repository-context.md), [knowledge graph](../../.ai/context/knowledge-graph.md), and relevant [standards](../../.ai/standards/) before implementation.
3. This repository has no application or infrastructure baseline. Do not claim a technology, Harness model, cloud provider, runtime, or infrastructure platform without evidence.
4. Do not create or modify application code. Work is limited to Harness pipelines and platform-delivery assets.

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
