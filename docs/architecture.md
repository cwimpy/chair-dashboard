# Architecture Decisions

## ADR-001: Data-source abstraction layer

**Status:** Accepted
**Date:** April 2026

### Context

The dashboard needs to be useful immediately (before Ellucian access is
provisioned) and also support live Banner integration once that access lands.
Building two separate apps would be wasteful; building one app that hard-codes
"manual mode now, Ellucian later" would create a painful refactor when access
is granted.

### Decision

Introduce a `DataSource` interface with three implementations: `ManualDataSource`,
`CsvDataSource`, `EllucianDataSource`. A `CompositeDataSource` tries each in
priority order and returns the first that succeeds. The UI imports only the
composite singleton; it has no knowledge of which backend answered any given
query.

### Consequences

- **Positive:** Lighting up Ellucian is a backend-only change with zero UI work.
- **Positive:** ITS can review the entire integration surface in one ~200-line
  file (`ellucian.ts`).
- **Positive:** Provenance flows through the abstraction unchanged, so users
  always see source attribution.
- **Negative:** Slight indirection cost for developers reading the code for
  the first time.
- **Negative:** A given metric must have the same shape across all sources,
  which constrains future Ellucian-specific features. (Acceptable for v1.)

---

## ADR-002: Provenance as a first-class UI concern

**Status:** Accepted
**Date:** April 2026

### Context

A perennial failure mode of academic dashboards is that users don't trust the
numbers. Either they're stale, or it's unclear whether they came from Banner
or someone's spreadsheet. Trust collapses, the dashboard goes unused.

### Decision

Every metric on screen carries a visible `ProvenanceBadge` showing the source
(Banner / IR Export / Manual), the date it was fetched or entered, and on
hover, the responsible person.

### Consequences

- **Positive:** Users can immediately judge whether a number is current
  enough to act on.
- **Positive:** When Ellucian comes online, badges visibly upgrade across the
  app — a tangible "the system got better" moment for stakeholders.
- **Negative:** Slightly more visual chrome on each card. We've used a small,
  monospace, subdued treatment to keep this from becoming noisy.

---

## ADR-003: Supabase + Vercel for the POC

**Status:** Accepted (revisitable)
**Date:** April 2026

### Context

The POC needs a place to store manual entries and CSV uploads, plus auth and
row-level security. Time-to-deploy matters more than long-term hosting strategy
at this stage.

### Decision

Use Supabase (Postgres + Auth + RLS + Storage) as the backend and Vercel for
the frontend. Both have generous free tiers and one-command deploys.

### Consequences

- **Positive:** From zero to deployed in under an hour.
- **Positive:** Postgres + RLS gives us real production-grade authorization,
  not a toy.
- **Negative:** Long-term, A-State ITS may prefer self-hosted infrastructure.
  Both Supabase and Vercel are fully replaceable: Supabase → any Postgres,
  Vercel → any Node-capable host. The application code does not depend on
  vendor-specific features.

### Migration path to A-State infrastructure

If ITS prefers institutional hosting:
1. Replace Supabase with on-premises Postgres + an auth shim (or A-State SSO).
2. Replace Vercel with an A-State Node host or static-file CDN.
3. The data-source abstraction layer is unchanged.
