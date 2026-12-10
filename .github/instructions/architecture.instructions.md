---
applyTo: "**/*"
---
# Architecture Instruction

## Repository-specific guidance
- Start from [repository context](../../.ai/context/repository-context.md). The repository has no application or infrastructure baseline.
- Do not invent service boundaries or platform components. Document discovered components and mark unknown areas explicitly.
- Keep [knowledge graph](../../.ai/context/knowledge-graph.md) synchronized with real systems and dependencies.

## Accepted patterns
- Explicit interfaces and typed contracts.
- Small, composable modules rather than monolith infrastructure wrappers.
- Immutable artifacts and environment promotion.
- Least privilege and failure containment.

## Prohibited patterns
- Architecture diagrams that imply unimplemented systems.
- Shared mutable infrastructure as a hidden dependency.
- Cloud/vendor abstractions without an identified requirement.
- Circular service dependencies or privileged components without threat analysis.

## Quality gates
- Components, owners, interfaces, dependencies, and failure modes are documented.
- Reversibility and migration impact are stated.
- Security and operational impacts are reviewed.
