# Knowledge Graph

## Harness and Platform Systems

| Node | Type | Current Status | Relationships |
|---|---|---|---|
| Repository | Source-control system | Confirmed | Contains source and platform delivery configuration |
| GitHub | Source host | Confirmed remote | May provide repository and GitX integration |
| Harness | Delivery platform | Unknown | Must be confirmed before account, project, org, pipeline, connector, or delegate assets are generated |
| Infrastructure | Deployment target | Unknown | May be Terraform, Kubernetes, VM, or another explicitly identified platform |
| Artifact Registry | Artifact system | Unknown | Stores immutable build artifacts |
| Identity and Secrets | Platform security system | Unknown | Supplies short-lived identities and secret references |
| Observability | Operational system | Unknown | Provides deployment health, signals, alerts, and runbooks |

## Dependency Relationships

```text
[Developer] --> [Pull Request]
  --> [CI Validation]
  --> [Immutable Artifact]
  --> [Approved Environment]
  --> [Deployed Workload]
  --> [Observability Data]
  --> [Alerts and Runbooks]

[Infrastructure Definition] --> [Validation Plan]
  --> [Review]
  --> [Deployment]
  --> [Drift Detection]

[Source Repository] --> [Harness Pipelines]
                      [Harness Services]
                      [Harness Environments]
                      [Infrastructure Definitions]
                      [Delegate and Connector Configuration]
                      [RBAC and Policies]
                      [Deployment Runbooks]
```

## Infrastructure

No IaC or deployment files are present. The relationship between environments, modules, clusters, networks, identities, and state backends is unknown and must be captured before infrastructure changes.
