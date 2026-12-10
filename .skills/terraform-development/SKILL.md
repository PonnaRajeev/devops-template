# Terraform Development Skill

## Purpose
Implement or review Terraform only when `.tf` evidence or an approved Terraform target exists.

## Trigger Conditions
- Terraform files or modules are present or requested.
- Infrastructure migration requires Terraform.
- Terraform security or quality review is requested.

## Inputs
- Repository context and IaC/infrastructure instructions.
- Target provider, state model, environment, and approval.

## Outputs
- Focused configuration or review.
- Format, validate, lint, security, and plan evidence.
- Apply and rollback guidance.

## Rules
- Reuse providers and module conventions already in repository.
- Moderate module abstraction; avoid thin wrappers.
- Encrypt and lock state; never commit state or secrets.
- Separate plan from apply and require approval for production.

## Example
For a network change, identify existing modules and provider version, update a typed module input, run `terraform fmt -check`, `terraform validate`, and `terraform plan`, then report replacement/destruction risk.

## Validation Checklist
- [ ] Format and validation pass.
- [ ] Plan reviewed for unintended replacement/destruction.
- [ ] State access and secrets are safe.
- [ ] Apply and rollback are documented.
