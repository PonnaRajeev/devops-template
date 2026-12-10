---
context: Infrastructure Topology
parent: .github/context/digital-twin.md
---

# Infrastructure Topology: devops-template

## Compute Infrastructure
- **Platform**: Enterprise Cloud Container Compute Instance
- **Target Environments**: Multi-environment partitioning (Development, Staging, Production)
- **High-Availability**: PodDisruptionBudgets and multi-replica deployment scheduling

## Workload Specifications
| Resource Kind | Name / Identifier | Source File |
|---|---|---|
| Container | Default Workload | `Dockerfile` |

## Cloud Platforms & Resource Providers
- Cloud-Agnostic / Multi-Cloud Capable (AWS / Azure / GCP)

## Network Points
- Default Internal Service Network

## Topology References
- [Architecture Digital Twin](digital-twin.md)
- [Deployment Topology Diagram](../diagrams/deployment-topology.mmd)
