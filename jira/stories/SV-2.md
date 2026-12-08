# SV-2 — Protect main and adopt tracked pull requests

**Epic:** [SV-1 — Portfolio delivery and governance](../epics/SV-1.md)

**Status:** In progress

As the portfolio owner, I want changes tracked by story and merged through a pull request so every deployment has a traceable source.

## Acceptance criteria

- Direct pushes to `main` are blocked by an active repository ruleset.
- Portfolio work uses `SV` story keys and feature branches.
- GitHub automatically deletes eligible merged feature branches.
- Cloudflare continues to deploy from `main`.
