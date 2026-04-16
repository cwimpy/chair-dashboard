# Ellucian Banner Access Request — Academic Operations Dashboard

**Requestor:** Dr. Cameron Wimpy, Chair, Department of Government, Law & Policy
**Audience:** A-State Information & Technology Services (ITS), Banner team
**Project:** Internal Academic Operations Dashboard (POC)
**Date:** April 2026

---

## 1. Summary

We are building an internal dashboard for department chairs and college deans
to monitor enrollment, course fill rates, and faculty load in real time. The
application is fully functional today using manual entry and IR-produced CSV
exports. To improve timeliness and reduce IR's reporting burden, we are
requesting **read-only API access to Banner via the Ethos Integration platform**.

This document specifies the access scope, data classification, security posture,
and operational commitments so ITS can evaluate the request against existing
data governance policy.

## 2. Scope of access requested

### 2.1 Endpoints

We are requesting **read-only** access to the following Ethos REST resources:

| Endpoint                | Purpose                                                | Refresh cadence |
|-------------------------|--------------------------------------------------------|-----------------|
| `/sections`             | Course section metadata, enrolled count, capacity      | Every 4 hours   |
| `/courses`              | Course catalog (titles, credit hours, prefixes)        | Daily           |
| `/academic-periods`     | Term codes, start/end dates, registration windows      | Weekly          |
| `/persons` (filtered)   | Faculty roster — name, rank, primary department        | Daily           |
| `/employees` (filtered) | Employment status, FTE, primary unit                   | Daily           |

### 2.2 Authentication

Standard Ethos OAuth2 client credentials grant. We will accept whatever client
provisioning workflow ITS uses (typically: ITS issues a `client_id` /
`client_secret` pair scoped to the endpoints above).

### 2.3 Out of scope (explicitly NOT requested)

To minimize FERPA exposure and access-review burden, this v1 explicitly does
**not** request:

- Student-level records (`/students`, `/student-academic-records`)
- Grades, GPAs, transcripts, financial aid, or holds
- Admissions or recruiting data
- Any write access to any endpoint
- Direct Oracle / ODS database access

If future use cases require student-level data (e.g., advising load by major),
that will be a separate access request reviewed independently.

## 3. Data classification & FERPA posture

| Data element                        | Classification | FERPA?           |
|-------------------------------------|----------------|------------------|
| Section metadata, capacity, totals  | Public/Internal| No               |
| Faculty names, rank, dept           | Directory      | No               |
| Aggregated enrollment counts        | Internal       | No (aggregated)  |

All data retrieved is either directory information or aggregated to the
section level. **No personally identifiable student information is fetched,
stored, displayed, or logged.**

## 4. Security commitments

### 4.1 Credential handling

- Ethos credentials stored only in server-side environment variables on the
  hosting platform (Vercel encrypted env vars or A-State-hosted equivalent).
- Credentials never exposed to the browser or committed to version control.
- Token refresh handled transparently; tokens cached in-memory only.

### 4.2 Application security

- All user authentication via A-State SSO (SAML/OIDC) when integrated.
- Row-Level Security in Supabase enforces that chairs see only their unit
  and deans see only their college.
- Every Ethos API call is logged with timestamp, endpoint, and requesting user
  to the `audit_log` table.

### 4.3 Hosting

POC: Vercel (frontend) + Supabase (cached/manual data).
Production option: A-State-hosted (we are flexible on hosting venue and will
follow ITS preference).

### 4.4 Data retention

- Cached Ethos responses retained for **48 hours maximum** in the application
  database to satisfy dashboard refresh windows.
- Manual entries and CSV uploads retained per A-State records-retention policy.
- Audit logs retained for **18 months** to support security review.

## 5. Operational considerations

### 5.1 Network egress

The application backend will need outbound HTTPS access to:
- `https://integrate.elluciancloud.com` (or the A-State Ethos endpoint URL)

### 5.2 Rate limits

We expect to make **fewer than 200 Ethos requests per hour** in steady state
(four refresh cycles per day across roughly 30 academic units). All requests
are batched and cached.

### 5.3 Failure handling

If Ethos is unreachable or returns an error, the dashboard automatically falls
back to the most recent IR CSV export, then to manual entries — without user
intervention. Provenance badges always indicate which source supplied each
number, so users can judge currency and trust.

## 6. What we are asking ITS to do

1. **Review and approve** the access scope above.
2. **Provision an Ethos client** (`client_id` + `client_secret`) with the
   endpoint scopes listed in §2.1.
3. **Confirm the Ethos base URL** for A-State's environment.
4. **Confirm any A-State-specific naming conventions** for academic period
   codes, owning institution units, etc., so we can map our queries correctly.

We are happy to:
- Present the dashboard architecture in a working session
- Run the integration through any A-State security review process
- Adjust scope, hosting, or retention policy to match ITS preferences

## 7. Contacts

| Role           | Name                | Contact                |
|----------------|---------------------|------------------------|
| Project lead   | Dr. Cameron Wimpy   | cwimpy@astate.edu      |
| Department     | Government, Law & Policy                          |
| Institute      | Institute for Rural Initiatives                   |

---

## Appendix A: Reference architecture

```
┌─────────────────┐      OAuth2       ┌─────────────────────┐
│  Dashboard API  │  ─────────────▶   │  Ethos Integration  │
│  (server-side)  │  ◀─────────────   │   (A-State Banner)  │
└────────┬────────┘    JSON, R/O      └─────────────────────┘
         │
         │ cached ≤ 48h
         ▼
┌─────────────────┐
│    Supabase     │     ◀────  Manual entry, CSV uploads
│   (Postgres)    │
└────────┬────────┘
         │ Row-Level Security
         ▼
┌─────────────────┐
│  React frontend │     ◀────  Chair, Dean, IR users (SSO)
└─────────────────┘
```

## Appendix B: Reference documentation consulted

- Ellucian Ethos Integration Design Center
- Ethos REST API specification (sections, courses, persons resources)
- EDUCAUSE FERPA guidance on directory information

## Appendix C: Code review

The entire Ellucian integration surface is contained in a single file:
`src/lib/data-sources/ellucian.ts` (≈200 lines). ITS is welcome to review
this file before credentials are provisioned.
