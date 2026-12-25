# Platform Technology Stack

**Platform:** Vishvakta / Eythal Buyer Commerce Platform  
**Status:** Canonical — keep identical in `buyer-web-app-ui-v1` and `buyer-web-app-bff-v1`  
**Last updated:** 2026-07-15

Approved languages, runtimes, and frameworks for the buyer channel. Agents and
developers must stay within this stack unless an ADR approves a change.

---

## Summary

| Repository | Language | Runtime / framework | UI / styling | Package manager |
|------------|----------|---------------------|--------------|-----------------|
| `buyer-web-app-ui-v1` | **TypeScript** | Next.js 16, React 19 | **Tailwind CSS 4 only** | **pnpm** |
| `buyer-web-app-bff-v1` | **Java 21** | Spring Boot 3.4, Gradle | N/A | **Gradle** |
| `buyer-web-app-api-local-mock` | **TypeScript** | Node 22+, Fastify 5 | N/A | **pnpm** |

---

## UI (`buyer-web-app-ui-v1`)

### Use

- TypeScript 7 (`strict: true`)
- Next.js 16 App Router
- React 19
- Tailwind CSS 4 for **all** styling
- pnpm as the only package manager

### Do not use

- **Twitter Bootstrap**, `react-bootstrap`, Bootstrap Vue, or any Bootstrap-derived CSS/JS
- Alternative CSS/component frameworks: Material UI (MUI), Ant Design, Chakra UI, Bulma, Foundation, Semantic UI
- CSS-in-JS: styled-components, Emotion, Stitches
- jQuery or legacy DOM utility libraries
- npm or yarn lockfiles

### Naming clarification

**Spring Boot** (BFF) is the Java application framework. It is unrelated to
Twitter Bootstrap. The buyer UI uses **Tailwind CSS**, not Bootstrap.

---

## BFF (`buyer-web-app-bff-v1`)

### Use

- Java 21 (LTS)
- Spring Boot 3.4.x
- Spring Security (OAuth 2.0 / OIDC)
- Gradle (OD-014 resolved)
- Redis / Valkey for sessions
- OpenTelemetry for observability

### Do not use

- Node.js, TypeScript, or Python for BFF application code
- Direct database access from the BFF
- Maven or alternative build tools without a new ADR

---

## Local mock (`buyer-web-app-api-local-mock`)

### Use

- TypeScript 5+
- Node.js 22+
- Fastify 5
- pnpm
- Vitest

### Do not use

- Java or Spring for this service
- `/bff/v1` routes (BFF owns the buyer-facing API)
- UI/CSS frameworks (this repo has no browser UI)

---

## Changing the stack

Any change to an approved language, framework, or major dependency requires an
Architecture Decision Record in `docs/ADR/` before adoption.
