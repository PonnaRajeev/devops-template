---
document: Phase 1 -> Phase 2 Target Repository Handoff
phase: 1
target_repository_path: "C:\Users\RajeevPonna\OneDrive - Gradera Inc\Documents\IES training\operations-dashboard-test"
target_repository_name: "operations-dashboard-test"
suggested_environment: "azure-static-web-apps"
source-of-truth: .github/context/digital-twin.md
---

# Phase 1 Handoff: Target Repository Registration

**Phase 1** runs in this **devops-template** tool repository and generates/refreshes the reusable
framework here. It also registers the downstream **target repository** that **Phase 2** will generate into.

## Registered Target Repository
- **Absolute Path**: `C:\Users\RajeevPonna\OneDrive - Gradera Inc\Documents\IES training\operations-dashboard-test`
- **Repository Name**: `operations-dashboard-test`
- **Files Discovered (at handoff)**: 164
- **Detected Frameworks**: React, Vite, TailwindCSS, Vitest, ESLint, TypeScript
- **Suggested Environment**: `azure-static-web-apps`
- **Suggested Platform**: Azure Static Web Apps (SWA)

## Confirm the Environment
Study `.github/deployment-options/deployment-options-matrix.md`, then set your choice here. Phase 2 reads
`selected_environment` when `--environment=` is not supplied.

```yaml
selected_environment: azure-static-web-apps
decision_status: PENDING_CONFIRMATION
```

## Run Phase 2 (in the target repository)
```bash
# Uses the registered target path and the selected_environment above:
node scripts/devops-create.mjs --phase=2

# Or specify explicitly:
node scripts/devops-create.mjs --phase=2 --target="<absolute-path-to-target-repo>" --environment=<key>
```
