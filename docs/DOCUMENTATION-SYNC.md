# Documentation Sync Policy

**Platform:** Vishvakta / Eythal Buyer Commerce Platform  
**Repositories:** `buyer-web-app-ui-v1` · `buyer-web-app-bff-v1`  
**Related (local dev):** `buyer-web-app-api-local-mock`  
**Status:** Canonical — keep identical in both repositories  
**Last updated:** 2026-07-15

Both deployables share one buyer-channel architecture. Documentation must stay
aligned so agents and developers reach the same conclusions from either repo.

---

## Repository map

| Repository | Role | Package / runtime |
|------------|------|-------------------|
| `buyer-web-app-ui-v1` | Buyer Web UI | Next.js / TypeScript |
| `buyer-web-app-bff-v1` | Buyer BFF | Spring Boot / Java |
| `buyer-web-app-api-local-mock` | Local gateway/domain stand-in | Node / Fastify (dev only) |

**Companion repo rule:** when working in one repo, know what the other owns —
see [`RESPONSIBILITY-MATRIX.md`](./RESPONSIBILITY-MATRIX.md).

**Mock sync rule:** when the BFF gains a new `integration/*` client, add matching
routes and fixtures in `buyer-web-app-api-local-mock` per its
[`GATEWAY-CONTRACTS.md`](../../buyer-web-app-api-local-mock/docs/GATEWAY-CONTRACTS.md).

---

## Required documentation (both repos)

Every repository must contain:

| Path | Scope | Sync level |
|------|-------|------------|
| `AGENTS.md` | Agent instructions for **this** repo | Repo-specific body; shared reading order & boundary rules |
| `README.md` | Human onboarding for **this** repo | Repo-specific; same platform context section |
| `docs/RESPONSIBILITY-MATRIX.md` | UI vs BFF ownership | **Identical** in both repos |
| `docs/DOCUMENTATION-SYNC.md` | This policy | **Identical** in both repos |
| `docs/ARCHITECTURE.md` | Platform topology | Shared sections identical; repo boundary table may emphasise local repo |
| `docs/AUTHENTICATION.md` | Session / OIDC model | **Keep aligned** — same behaviour both sides |
| `docs/API-CONTRACTS.md` | `/bff/v1` public API | **Keep aligned** — BFF publishes, UI consumes |
| `docs/TECH-STACK.md` | Approved languages & frameworks | **Identical** in both repos |
| `docs/SECURITY.md` | Threat model & rules | Shared principles; repo-specific examples allowed |
| `docs/DEVELOPMENT-STANDARDS.md` | Coding standards | Repo-specific stack sections |
| `docs/DEPLOYMENT.md` | Deploy topology | Repo-specific runtime details |
| `docs/ENVIRONMENTS.md` | Deploy profiles (`env/*.env`) | Repo-specific; **aligned profile ids** with companion repo |
| `docs/ADR/README.md` | ADR process | Aligned; index lists repo + shared ADRs |
| `docs/plans/` | Implementation plans | Per-repo; cross-repo plans note companion impact |
| `.cursor/rules/architecture.mdc` | Cursor boundary rule | **Keep aligned** |
| `.cursor/rules/security.mdc` | Cursor security rule | **Keep aligned** |
| `.cursor/rules/coding-standards.mdc` | Cursor coding rule | Repo-specific stack |
| `.cursor/rules/planning-workflow.mdc` | Plan-before-code rule | **Keep aligned** |

---

## Sync levels

### Identical (byte-for-byte goal)

These files must match across both repositories unless a repo-specific
header/footer is explicitly allowed:

- `docs/RESPONSIBILITY-MATRIX.md`
- `docs/DOCUMENTATION-SYNC.md`
- `docs/API-CONTRACTS.md` (public BFF surface)
- `docs/CONTRACT-GOVERNANCE.md`
- `docs/TECH-STACK.md`
- `.cursor/rules/planning-workflow.mdc`

### Aligned (same decisions, may differ in examples)

- `docs/ARCHITECTURE.md`
- `docs/AUTHENTICATION.md`
- `docs/SECURITY.md`
- `.cursor/rules/architecture.mdc`
- `.cursor/rules/security.mdc`

### Repo-specific

- `AGENTS.md` (identity, stack, commands — but same boundary principles)
- `docs/DEVELOPMENT-STANDARDS.md`
- `docs/DEPLOYMENT.md`
- `docs/ENVIRONMENTS.md` (both repos — same profile ids: `local`, `cloud-dev`, `on-prem-dev`, `cloud-prod`)
- Source code, build files, CI

---

## When to update both repos

| Change type | Update both? |
|-------------|--------------|
| Responsibility shift (UI vs BFF) | **Yes** — matrix + AGENTS + ARCHITECTURE |
| New `/bff/v1` endpoint or contract change | **Yes** — API-CONTRACTS + both AGENTS if client/server impact |
| Authentication / session model | **Yes** — AUTHENTICATION + SECURITY + ADR in both |
| Platform topology / gateway boundary | **Yes** — ARCHITECTURE + ADR in both |
| UI-only styling / component pattern | UI only |
| BFF-only integration client | BFF + mock (local fixtures) |
| New gateway route for local dev | Mock `GATEWAY-CONTRACTS.md` + BFF integration client |
| New ADR affecting both channels | Same ADR number/title in both `docs/ADR/` |

---

## Agent workflow

Before implementing:

1. Read `AGENTS.md` in the **current** repo
2. Read `docs/RESPONSIBILITY-MATRIX.md` — confirm the feature belongs here
3. If the change touches the other repo, note it in `docs/plans/<feature>.md`
   and update companion docs in the same PR series

Before finishing:

- [ ] Responsibility still matches matrix
- [ ] Shared docs updated in both repos if required
- [ ] ADR created if an approved boundary changed

---

## PR checklist (paste into description)

```text
Repo:
Companion repo impact: (none | docs | code | both)
RESPONSIBILITY-MATRIX.md updated in both repos: (y/n/na)
API-CONTRACTS.md updated in both repos: (y/n/na)
AUTHENTICATION.md updated in both repos: (y/n/na)
ADR added: (id / na)
```

---

## Drift detection

Run from either repository (expects sibling checkout):

```bash
./scripts/check-doc-sync.sh
```

Manual checks if the companion repo is not checked out locally:

1. Compare `docs/RESPONSIBILITY-MATRIX.md` between repos — must be identical
2. Compare `docs/API-CONTRACTS.md` — public contracts must match
3. Compare boundary sections in both `AGENTS.md` files

Resolve drift in favour of the matrix and latest accepted ADR.
