# Chair & Dean Dashboard — Proof of Concept

An internal academic operations dashboard for department chairs and deans, designed to
work today with manual entry and CSV uploads, and to integrate with Ellucian Banner via
the Ethos REST API once institutional access is provisioned.

## Audience

- **Chairs** — daily operational view of their unit (enrollment, fill rates, faculty load)
- **Deans** — cross-unit comparability across departments in a college
- **ITS / IR** — architecture review, data governance, integration planning

## Core architectural principle: data-source abstraction

Every metric flows through a `DataSource` interface with three implementations:

```
src/lib/data-sources/
├── manual.ts        # Postgres-backed, works today
├── csv.ts           # Drop in IR exports, works today
└── ellucian.ts      # Ethos REST client, stubbed pending access
```

Each metric carries a provenance badge (`Manual` / `IR Export 2026-03` / `Live: Banner`)
so users always know where a number came from and when it was last refreshed.

This means:
1. The dashboard is **fully usable on day one** with manual + CSV data.
2. Swapping in real Ellucian data later is a **backend change, not a rebuild**.
3. ITS/IR can review the integration surface area in isolation (`ellucian.ts` is ~200
   lines and contains every external call).

## Tech stack

- **Frontend**: React 18 + Vite + TypeScript
- **Styling**: Tailwind CSS with A-State institutional palette
- **Charts**: Recharts
- **State**: TanStack Query for server state, Zustand for UI state
- **Backend (POC)**: Supabase (Postgres + Auth + Row-Level Security)
- **Auth**: SSO via SAML/OIDC against A-State's identity provider (Banner integration
  audience already has this); Supabase email-magic-link as a fallback for the POC
- **Hosting**: Vercel (frontend) + Supabase (data)

## What ITS/IR needs to provide for the Ellucian phase

A formal request bundle is in `docs/ellucian-access-request.md`. The short version:

1. An **Ethos API client** (OAuth2 client credentials) with read-only scope on:
   - `/sections` (course sections, enrollments, capacity)
   - `/courses` (course catalog)
   - `/persons` + `/employees` (faculty roster, no student PII required for v1)
   - `/academic-periods` (term metadata)
2. Data classification confirmation — no FERPA-protected student-level data is
   requested for v1; all student metrics are aggregated by section.
3. Network egress — Ethos endpoint reachable from the Vercel/Supabase backend.

## Repo structure

```
chair-dashboard/
├── src/
│   ├── components/         # UI components
│   ├── pages/              # Route components
│   ├── lib/
│   │   ├── data-sources/   # The abstraction layer (the important part)
│   │   ├── metrics/        # Metric definitions, independent of source
│   │   └── supabase.ts
│   └── types/
├── docs/
│   ├── ellucian-access-request.md   # Hand this to ITS
│   ├── data-governance.md           # FERPA, retention, access
│   └── architecture.md              # Diagrams + decision record
├── supabase/
│   └── migrations/         # SQL schema
└── sample-data/            # CSV fixtures shaped like real IR exports
```

## Local development

```bash
npm install
cp .env.example .env.local   # Fill in Supabase + (later) Ellucian creds
npm run dev
```

## Deployment

```bash
vercel deploy
```

Supabase migrations run via `supabase db push`.
