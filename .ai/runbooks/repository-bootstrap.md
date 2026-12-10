# Runbook: Repository Bootstrap

## Purpose
Initialize source evidence before implementation.

## Symptoms or Trigger
- Empty repository or an implementation request for an unknown stack.

## Safety
- Do not guess a platform or deploy infrastructure.
- Do not commit secrets or generated credentials.

## Procedure
1. Inventory source, package, workflow, infrastructure, database, API, and security files.
2. Record confirmed technologies in repository context.
3. Replace unknown or assumed sections with evidence.
4. Add or remove only relevant instructions, agents, skills, and templates.
5. Update the knowledge graph and automation index.
6. Commit framework changes to a reviewed branch.

## Verification
- `git --no-pager status --short --branch`
- Confirm documentation links resolve.
- Confirm no placeholders remain in implemented sections.

## Rollback
Remove only framework files introduced in the current change set and restore the previous branch state.
