# Security Review Skill

## Purpose
Identify and remediate security defects or weak controls in repository changes.

## Trigger Conditions
- Authentication, authorization, secret, crypto, dependency, CI/CD, or infrastructure changes.
- Explicit security review request.
- A user-controlled value crosses a trust boundary.

## Inputs
- Security instructions and standards.
- Architecture, diff, dependency, identity, and data-flow information.

## Outputs
- Confidence-ranked findings.
- Impact, location, remediation, and validation.
- Residual risk or documented exception.

## Rules
- No intrusive testing outside authorization.
- Never copy credentials or secret values.
- Distinguish confirmed findings from hypotheses.
- Favor least privilege and fail-safe behavior.

## Example
Review a workflow using `pull_request_target`: verify the untrusted checkout is isolated, write permissions are absent, and deployment secrets are not exposed.

## Validation Checklist
- [ ] Trust boundaries mapped.
- [ ] Secrets and identities reviewed.
- [ ] Supply chain and third-party actions pinned.
- [ ] Remediation has a test or scanner gate.
