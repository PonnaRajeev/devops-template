---
instruction: Runtime & Configuration Standards
source-of-truth: .github/context/runtime-architecture.md
---

# Runtime Instructions

1. **Twelve-Factor Configuration**: Inject all environment variables through ConfigMaps and Secrets at container boot.
2. **Dynamic Endpoints**: Dynamic frontend configuration must be served at runtime (e.g. `/runtime-config.js`) with cache-control headers preventing browser caching.
3. **Graceful Shutdown**: Implement SIGTERM and SIGINT handling in all server processes.
