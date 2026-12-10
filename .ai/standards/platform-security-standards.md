# Platform Security Standards

## Identity

- Use short-lived credentials where supported.
- Grant least privilege to Harness connectors, delegates, CI jobs, service accounts, and cloud identities.
- Separate read, build, deploy, and administrator identities.

## Secrets

- Use an approved secret manager or Harness secret reference.
- Never commit secret values, delegate tokens, API keys, private keys, `.env` files, or secret-bearing state.
- Rotate and audit exposed secrets.

## CI/CD

- Set read-only default workflow permissions.
- Pin third-party actions and dependencies.
- Isolate untrusted pull requests from deployment credentials.
- Require approval and audit for production promotion.

## Infrastructure

- Scope network and IAM/RBAC policies to documented requirements.
- Encrypt state and artifacts.
- Verify plans or previews for replacement and destruction.
- Require rollback and drift review.
