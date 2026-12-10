# Incident Response Skill

## Purpose
Coordinate containment, recovery, communication, evidence preservation, and follow-up.

## Trigger Conditions
- Active production or security incident.
- Runbook generation or incident review.
- User-impacting availability or integrity degradation.

## Inputs
- Repository context and knowledge graph.
- Incident scope, owner, start time, symptoms, and available runbooks.

## Outputs
- Timeline and impact summary.
- Containment and recovery actions.
- Communication and escalation.
- Follow-up actions with owners.

## Rules
- Protect life and safety first.
- Prefer containment and rollback that are reversible.
- Preserve evidence and redact secrets.
- Avoid speculative root-cause claims.

## Example
For a failed deployment, pause promotion, roll back to the previously verified artifact if health checks fail, verify dependencies and telemetry, and open follow-up work for the regression.

## Validation Checklist
- [ ] Owner and decision-maker identified.
- [ ] Blast radius bounded.
- [ ] Recovery verified.
- [ ] Evidence preserved and post-incident review scheduled.
