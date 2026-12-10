---
applyTo: "**/*.{tf,tfvars,bicep,yaml,yml,json}"
---
# Infrastructure-as-Code Instruction

## Repository-specific guidance
- No `.tf`, Bicep, CloudFormation, Helm, or Kubernetes manifest evidence exists.
- Select a tool only after the target platform is known.

## Accepted patterns
- Reviewed modules or templates with typed inputs and outputs.
- Pinned providers/plugins/tool versions.
- Remote state with locking and encryption where relevant.
- Separate plan and apply identities, and explicit approval for apply.

## Prohibited patterns
- Generic modules that mirror one resource.
- `apply -auto-approve` for production.
- Secrets in variables, plans, state, or generated templates.
- Deep module nesting or hidden cross-module state dependencies.

## Quality gates
- Format and validate.
- Security and policy checks pass.
- Plan is reviewed for unintended replacement or destruction.
