# Public Reference Analysis

This analysis augments, but never overrides, repository evidence.

## Sources Reviewed

- [GitHub Copilot repository custom instructions](https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/add-custom-instructions/add-repository-instructions)
- [Terraform module development](https://developer.hashicorp.com/terraform/language/modules/develop)
- [Kubernetes security concepts](https://kubernetes.io/docs/concepts/security/)
- [Kubernetes Pod Security Standards](https://kubernetes.io/docs/concepts/security/pod-security-standards/)

## Practices Adopted

### Repository-specific AI guidance

GitHub custom instructions should use repository-wide and path-specific files, keep guidance close to the relevant code, and avoid instructions that conflict with existing repository conventions.

Adoption:

- repository-wide guidance is in [`.github/copilot/instructions.md`](../../.github/copilot/instructions.md);
- path-specific guidance is in [`.github/instructions/`](../../.github/instructions/);
- agents, prompts, and skills link to the repository context and standards.

### Platform delivery security

Platform delivery should use least privilege, protected environment secrets or secret references, immutable artifact versions, explicit approval, isolated deployment identities, secret masking, and audit trails.

Adoption:

- Harness connectors and delegates must use scoped identities and secret references;
- untrusted pull requests must not receive deployment credentials;
- third-party actions or plugins must be pinned where applicable;
- deployment approval and auditability are required.

### Terraform

Terraform guidance prefers reusable modules with clear inputs and outputs, moderate nesting, and flat composition when possible. Thin wrappers around one resource should be avoided.

Adoption:

- module structure and quality gates are conditional on repository evidence or a documented Terraform implementation;
- root modules consume focused child modules through typed inputs and outputs.

### Kubernetes

Kubernetes guidance emphasizes control-plane protection, workload isolation, network policy, secret handling, admission control, auditing, and least privilege.

Adoption:

- Kubernetes instructions prohibit privileged containers, root-by-default workloads, host namespace access, unrestricted network paths, plaintext production secrets, and unreviewed cluster-wide changes.

## Unused or Conditional References

- AWS, Azure, GCP, Docker, Red Hat, and CNCF guidance is not incorporated as a hard requirement until repository evidence identifies the target platform.
- External vendor patterns must not override the repository's chosen platform or local conventions.
