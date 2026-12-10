---
applyTo: "**/{observability,monitoring,dashboards,alerts,logging,telemetry}/**"
---
# Observability Instruction

## Repository-specific guidance
- No runtime or telemetry implementation exists. Do not claim SLOs or alert coverage.
- Introduce service-level indicators only after a workload and user journey are known.

## Accepted patterns
- Structured logs, trace and request correlation, service metrics, useful dashboards, actionable alerts, and documented ownership.
- PII minimization and retention controls.

## Prohibited patterns
- Logging secrets or full sensitive payloads.
- Alerts without owners or runbook links.
- Dashboard-only monitoring with no service-level objective or user impact.

## Quality gates
- Critical failures are detectable and actionable.
- Tests include telemetry assertions for representative flows.
