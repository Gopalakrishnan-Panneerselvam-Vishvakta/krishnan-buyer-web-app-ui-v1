# Architecture Decision Records (ADR)

## Purpose

ADRs capture significant architectural decisions for `buyer-web-app-ui-v1`
and their relationship to the shared buyer platform.

Create an ADR **before** changing:

- Frontend framework or major dependencies
- Authentication or session model
- BFF communication boundary
- Rendering strategy baseline
- API versioning policy
- Package manager

---

## Format

Use numbered files:

```text
docs/ADR/
  0001-record-architecture-decisions.md
  0002-session-cookie-same-origin-routing.md
```

Each ADR should include:

1. **Title**
2. **Status** (Proposed | Accepted | Deprecated | Superseded)
3. **Context**
4. **Decision**
5. **Consequences**
6. **Alternatives considered**

Template: [Michael Nygard ADR format](https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions)

---

## Index

| ADR | Title | Status | Repos |
|-----|-------|--------|-------|
| [0001](../buyer-web-app-bff-v1/docs/ADR/0001-gradle-build-tool.md) | Gradle as Build Tool | Accepted | BFF |
| [0002](./0002-local-bff-rewrites.md) | Local Same-Origin BFF Routing | Accepted | UI |

---

## Cross-Repository ADRs

Decisions affecting both UI and BFF should be recorded in **both** repositories
with the same ADR number and title, or a single canonical ADR in the BFF repo
referenced from the UI repo.

Platform-wide decisions (session store, IdP, gateway routes) are typically
owned by the BFF repo.

---

## Process

1. Copy template into `docs/ADR/NNNN-short-title.md`
2. Set status to **Proposed**
3. Review with platform architect
4. Set status to **Accepted** before implementation
5. Update related docs (`ARCHITECTURE.md`, `AUTHENTICATION.md`, etc.)
