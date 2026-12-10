---
applyTo: "**/{infra,infrastructure,platform,terraform,modules,kubernetes,helm,charts,cloud}/**"
---
# Infrastructure Instruction

## Repository-specific guidance
- No infrastructure platform or IaC tool is present. Do not assume AWS, Azure, GCP, Kubernetes, or Terraform.
- Use the existing platform's conventions when evidence is added.

## Accepted patterns
- Repeatable infrastructure, immutable configuration, environment separation, least privilege, explicit state boundaries, and drift detection.
- Resource names and tags that support ownership and cost attribution.

## Prohibited patterns
- Manual-only production changes.
- Public exposure or broad network/IAM policies without a documented requirement.
- Hard-coded account, subscription, region, endpoint, or secret values.

## Quality gates
- Format, validation, lint, security scan, and preview complete.
- State access, rollback, and ownership are documented.
