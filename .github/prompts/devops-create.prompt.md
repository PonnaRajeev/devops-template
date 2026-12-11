---
name: devops-create
description: Discover repository and build complete Architecture Digital Twin and DevOps Framework.
argument-hint: [target-repo-path]
---

# Execution Instructions
This framework generates in two explicit phases:

**Phase 1 (in the `devops-template` tool repo)** — `node scripts/devops-create.mjs --phase=1 [--target=<path>]`
1. Refresh the reusable framework in the tool repository.
2. Register the target repository in `.github/context/target-repository.md`.

**Phase 2 (against the target repo)** — `node scripts/devops-create.mjs --phase=2 --target=<path> --environment=<key>`
1. Run discovery across the target repository.
2. Construct the Architecture Digital Twin.
3. Emit all required context, diagrams, commands, prompts, skills, agents, instructions, workflows, and validation reports.
4. Regenerate environment-specific artifacts for the confirmed environment key.
