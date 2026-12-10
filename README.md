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
