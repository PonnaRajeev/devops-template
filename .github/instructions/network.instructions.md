---
instruction: Network & Ingress Standards
source-of-truth: .github/context/network-flows.md
---

# Network Instructions

1. **TLS Termination**: All public traffic must terminate TLS 1.3 at the perimeter ingress controller.
2. **Internal Routing**: Internal pod-to-pod communications must route exclusively through Kubernetes Service VIPs.
