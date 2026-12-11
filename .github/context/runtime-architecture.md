---
context: Runtime Architecture
parent: .github/context/digital-twin.md
---

# Runtime Architecture: devops-template

## Execution Engine
- **Runtime Environment**: YAML, JavaScript, Python
- **Entry Points**:
  - `scripts/devops-create.mjs`

## Configuration Management
- **Configuration Pattern**: Environment-based Twelve-Factor configuration (ConfigMaps & Secrets injection at container boot)
- **Dynamic Config**: Runtime configuration served dynamically without browser caching for instant environment adaptability.

## Health Probes & Telemetry
- **Probe**: Standard TCP/HTTP Container Probe

## Runtime References
- [Architecture Digital Twin](digital-twin.md)
- [Network Flows Context](network-flows.md)
