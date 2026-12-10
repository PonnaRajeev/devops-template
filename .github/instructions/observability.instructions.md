---
instruction: Observability & Telemetry Standards
source-of-truth: .github/context/runtime-architecture.md
---

# Observability Instructions

1. **Health Endpoints**: Applications must expose `GET /api/health` returning HTTP 200 with JSON payload containing status and version.
2. **Structured Logging**: Emit all logs in JSON format with timestamp, severity level, and correlation ID.
