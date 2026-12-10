---
context: Network Flows
parent: .github/context/digital-twin.md
---

# Network Flows: devops-template

## Network Segmentation & Routing
- Edge Perimeter: Ingress Controller terminating external TLS and mapping routing rules
- Cluster Internal Network: Isolated namespace with dedicated network boundaries
- Pod-to-Service: Kubernetes CoreDNS service discovery and ClusterIP VIP routing
- Egress Perimeter: Restricted egress via egress firewalls and secure proxy

## Ingress & Egress Rules
- **Ingress**: Restricted to port 443 (HTTPS) and port 80 (HTTP redirect) at the perimeter.
- **Pod Communication**: Bounded within Kubernetes Service virtual IPs.
- **Egress**: Restricted to verified cloud APIs, container registries, and external dependency endpoints.

## Network References
- [Architecture Digital Twin](digital-twin.md)
- [Network Topology Diagram](../diagrams/network-topology.mmd)
