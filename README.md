# devops-template

This repository is a Harness and platform engineering framework bootstrap. It does not define application code or application-level architecture.

## AI Engineering Framework

The repository includes Copilot instructions, Harness/platform instructions, prompts, agents, skills, standards, and operational templates under `.github/` and `.ai/`.

- [Framework index](.ai/index.md)
- [Repository context](.ai/context/repository-context.md)
- [Copilot instructions](.github/copilot/instructions.md)
- [Knowledge graph](.ai/context/knowledge-graph.md)

## Usage

For an existing or new repository, use the single Copilot slash command (the workspace must be open in VS Code):

```text
/devops-create C:\path\to\repository
```

The `/devops-create` Agent Skill discovers the target repository and creates only Harness and platform assets: pipeline and service definitions, environments, infrastructure definitions, IaC, delegates and connectors, RBAC, policies, CI/CD promotion, security, observability, documentation, and runbooks. It must not create application code or deploy infrastructure; validation uses local checks and previews. It is installed at `.github/skills/devops-create/SKILL.md`; select the **Copilot** harness (not **Local**) in Chat for it to appear as a slash command.

1. Add or import the application and infrastructure source.
2. Replace assumptions in repository context with verified evidence.
3. Select only relevant specialized instructions, prompts, agents, and skills.
4. Add CI/CD and deployment implementations behind review and approval.
5. Update the knowledge graph and automation index after architecture changes.

## Repository State

- Branch: `develop`
- Remote: `PonnaRajeev/devops-template`
- Commits: none
- Tracked files: framework files only



## Architecture-Driven DevOps Engineering Framework

This repository is governed by an **Architecture Digital Twin** as its authoritative source of truth.

### Architecture Digital Twin
- [Master Digital Twin](.github/context/digital-twin.md)
- [System Architecture](.github/context/system-architecture.md)
- [Infrastructure Topology](.github/context/infrastructure-topology.md)
- [Runtime Architecture](.github/context/runtime-architecture.md)
- [Deployment Architecture](.github/context/deployment-architecture.md)
- [Security Architecture](.github/context/security-architecture.md)
- [Data Flows](.github/context/data-flows.md)
- [Network Flows](.github/context/network-flows.md)
- [Service Dependencies](.github/context/service-dependencies.md)
- [Platform Architecture](.github/context/platform-architecture.md)

### Architecture Diagrams
- [Diagram Catalog](.github/diagrams/architecture-diagrams.md)

### DevOps Workflow Commands
The repository enforces a strict, deterministic 4-stage engineering lifecycle:
```
  /plan  ──▶  /tasks  ──▶  /implement  ──▶  /review
```

1. **`/plan`** ([Command](.github/commands/plan.md) | [Skill](.github/skills/plan/SKILL.md)): Create an implementation and deployment strategy including architecture impact, security analysis, dependencies, risks, validation steps, rollback strategy, effort estimate, and acceptance criteria.
2. **`/tasks`** ([Command](.github/commands/tasks.md) | [Skill](.github/skills/tasks/SKILL.md)): Convert the plan into executable tasks with owners, dependencies, priorities, validation steps, and definitions of done.
3. **`/implement`** ([Command](.github/commands/implement.md) | [Skill](.github/skills/implement/SKILL.md)): Execute tasks using specialized agents and skills, updating the repository and validating changes.
4. **`/review`** ([Command](.github/commands/review.md) | [Skill](.github/skills/review/SKILL.md)): Perform multi-dimensional architectural, security, reliability, scalability, performance, operational readiness, and deployment readiness reviews.

### Generate Framework for any Repository
```bash
node scripts/devops-create.mjs <target-repo-path>
# or in Copilot Chat:
/devops-create <target-repo-path>
```

### Framework Validation
- [Validation Report](.github/validation/validation-report.md)
