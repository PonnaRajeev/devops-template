# Repository Context

## Executive Summary

`PonnaRajeev/devops-template` is a Harness and platform engineering bootstrap with no commits, tracked source files, workflows, manifests, or documentation. Repository discovery cannot identify a Harness account, target cloud, infrastructure runtime, deployed service, delegate model, or established platform convention. The framework separates confirmed facts from assumptions and does not model application code.

## Business Domain

- Confirmed: no business-domain information is present.
- Assumption: the repository will be used to provide reusable platform, delivery, security, and operational engineering patterns.
- No customer, data-classification, or regulatory claim should be made without repository evidence.

## High-Level Architecture

No application architecture is currently evidenced. A future implementation should keep deployment code, application code, infrastructure, and operational runbooks connected through explicit interfaces.

```text
Source and templates
  -> validation in pull requests
  -> artifact generation
  -> reviewed deployment
  -> runtime platform
  -> metrics, logs, traces, alerts
```

## Technology Inventory

| Area | Confirmed | Status |
|---|---|---|
| Application | None | Not determined |
| Languages | None | Not determined |
| Package managers | None | Not determined |
| Containers | None | Not determined |
| Infrastructure as code | None | Not determined |
| CI/CD | Git remote only | Harness is unknown and must be confirmed before pipeline generation |
| Cloud provider | None | Not determined |
| Kubernetes | None | Not determined |
| Database | None | Not determined |
| Observability | None | Not determined |

## Dependency Inventory

- No source or dependency manifests exist.
- Dependencies must be pinned or locked, reviewed for licensing and vulnerabilities, and introduced only with a manifest appropriate to the selected technology.

## Deployment Architecture

No deployment architecture is evidenced. Add one only after a workload and target environment are selected. Preferred baseline: immutable artifacts, environment promotion, least-privilege credentials, pre-deployment validation, explicit rollback, and change traceability.

## Security Architecture

No security controls are evidenced. Mandatory baseline:

- least-privilege identities;
- short-lived credentials for automation;
- secret-manager-backed secrets;
- branch and environment protections;
- dependency and artifact scanning;
- security review for privileged or externally reachable changes.

## CI/CD Architecture

No CI/CD workflow exists. A first workflow should validate formatting and syntax, run unit and security checks, build a reproducible artifact, and require pull-request approval. Deployments must remain separate from untrusted pull-request forks.

## Operational Architecture

No runtime, SLO, alert, or support model exists. Introduce ownership, service metadata, SLOs, dashboards, alerts, and runbooks when a deployable service is added.

## Coding Standards Summary

- Repository evidence and existing local patterns win over this bootstrap.
- Prefer small, reviewable changes.
- Keep configuration explicit and avoid environment-specific hidden defaults.
- Pin tool and dependency versions where practical.
- No secrets in source or logs.
- Every non-trivial change requires validation and rollback evidence.

## Discovery Evidence

- Current branch: `develop`
- Remote: `https://github.com/PonnaRajeev/devops-template.git`
- Tracked files: none
- Commits: none
- Remote heads/tags: none
- Repository root: contains `.git` only
