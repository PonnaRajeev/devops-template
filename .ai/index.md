# AI Engineering Framework Index

## Repository Foundation

- [Repository Context](context/repository-context.md)
- [Public Reference Analysis](context/public-reference-analysis.md)
- [Knowledge Graph](context/knowledge-graph.md)

## Repository-wide Instructions

- [Copilot Instructions](../.github/copilot/instructions.md)

## Specialized Instructions

| Instruction | Scope |
|---|---|
| [Harness](../.github/instructions/harness.instructions.md) | Harness pipelines and delivery resources |
| [Platform](../.github/instructions/platform.instructions.md) | Infrastructure and platform design |
| [Security](../.github/instructions/security.instructions.md) | Security controls and secret handling |
| [Infrastructure](../.github/instructions/infrastructure.instructions.md) | Infrastructure composition |
| [IaC](../.github/instructions/iac.instructions.md) | Declarative infrastructure |
| [Deployment](../.github/instructions/deployment.instructions.md) | Promotion and rollback |
| [Observability](../.github/instructions/observability.instructions.md) | Metrics, logs, traces, alerts |

## Skills

The framework creates only platform, infrastructure, Harness, security, and reliability skills.

- [Terraform Development](../.skills/terraform-development/SKILL.md)
- [Kubernetes Development](../.skills/kubernetes-development/SKILL.md)
- [Harness Platform](../.skills/harness-platform/SKILL.md)
- [Security Review](../.skills/security-review/SKILL.md)
- [Troubleshooting](../.skills/troubleshooting/SKILL.md)
- [Incident Response](../.skills/incident-response/SKILL.md)

## Agents

| Agent | Primary Skill References |
|---|---|
| [Security Engineer](../.github/agents/security-engineer-agent.md) | Security Review |
| [DevOps](../.github/agents/devops-agent.md) | Terraform, Kubernetes |
| [Platform Engineer](../.github/agents/platform-engineer-agent.md) | Terraform, Kubernetes |
| [SRE](../.github/agents/sre-agent.md) | Troubleshooting, Incident Response |

## Slash Commands

- [DevOps Create Skill](../.github/skills/devops-create/SKILL.md) - `/devops-create <repository-path>` (Copilot harness)

## Tool Mapping

| Tool | Repository Use |
|---|---|
| Git | Branching, diff review, history, and rollback reference |
| Markdown | Instructions, prompts, standards, runbooks, and knowledge |
| Harness | Pipeline, service, environment, infrastructure, connector, delegate, RBAC, and policy configuration |
| Terraform | Conditional skill and instruction; no files currently exist |
| Kubernetes | Conditional skill and instruction; no manifests currently exist |
| Security scanners | Dependency, source, artifact, IaC, and secret checks where supported |
| Observability platform | Not selected until a runtime and environment are identified |

## Workflow Mapping

| Workflow | Primary Entry Points |
|---|---|
| Harness and platform setup | DevOps, Platform, and Security Agents |
| Harness pipeline change | DevOps Agent, Deployment and IaC instructions |
| Infrastructure change | Platform/DevOps Agents, IaC and infrastructure instructions |
| Security review | Security Engineer Agent, Security Review Skill |
| Deployment | DevOps Agent, Deployment Instructions |
| Incident response | SRE Agent, Incident Response and Troubleshooting Skills |
