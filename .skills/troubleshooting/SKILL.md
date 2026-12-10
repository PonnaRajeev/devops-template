# Troubleshooting Skill

## Purpose
Diagnose a defect or operational failure safely and reproducibly.

## Trigger Conditions
- Build, test, deployment, runtime, or infrastructure failure.
- Intermittent or environment-specific behavior.

## Inputs
- Symptom, scope, timeline, logs or metrics, configuration, and recent changes.

## Outputs
- Timeline and evidence.
- Hypotheses ordered by likelihood.
- Root cause or remaining unknowns.
- Safe remediation and prevention.

## Rules
- Observe before changing shared systems.
- Avoid destructive commands and secret-bearing output.
- Form a reproducible hypothesis and test one variable at a time.
- Preserve evidence and rollback details.

## Example
For a failed CI job, compare the failing step with prior successful runs, inspect runner and dependency logs with secrets redacted, and isolate toolchain or network changes before editing.

## Validation Checklist
- [ ] Symptom and scope are reproduced or bounded.
- [ ] Evidence is preserved.
- [ ] Change is smallest and reversible.
- [ ] Verification confirms resolution.
