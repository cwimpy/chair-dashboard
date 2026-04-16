# Data Governance — Academic Operations Dashboard

## Principles

1. **Provenance is non-negotiable.** Every number displayed in the dashboard
   carries a visible badge showing where it came from (Banner / IR export /
   manual entry), who entered it, and when. No anonymous or sourceless data.

2. **Least privilege by default.** Users see only their own scope:
   - Chairs see their own department.
   - Deans see departments in their college.
   - IR / ITS / admin roles see all units.

3. **No student PII without explicit access review.** v1 operates entirely on
   aggregated section-level data and directory-information faculty data.

4. **Manual entries are first-class citizens.** Where no system feed exists,
   chairs can enter values themselves. These are clearly marked as manual and
   tracked with full audit history.

## Roles

| Role     | Sees                                  | Can edit                       |
|----------|---------------------------------------|--------------------------------|
| chair    | Own department                        | Manual entries for own dept    |
| dean     | Departments in own college            | Read-only                      |
| ir       | All units                             | Upload CSVs for any unit       |
| its      | All units (architecture / health)     | Read-only                      |
| admin    | All units                             | All operations                 |
| faculty  | (not in v1)                           | —                              |

## Audit trail

Every write operation and every Ethos API call is logged to `audit_log` with:
- Timestamp
- Acting user
- Action (`manual.create`, `manual.update`, `csv.upload`, `ethos.fetch`)
- Target (unit_id, term, endpoint)
- Metadata (changed fields, response status)

Audit logs retained 18 months.

## Data retention

| Data type             | Retention                              |
|-----------------------|----------------------------------------|
| Cached Ethos data     | 48 hours (operational cache)           |
| CSV uploads           | Per A-State records-retention policy   |
| Manual entries        | Indefinite (departmental record)       |
| Audit logs            | 18 months                              |
| User profiles         | While user is active employee + 90d    |

## FERPA posture

The application does not fetch, store, display, or log any student-level
personally identifiable information in its current scope. All student-related
metrics are aggregated to the course-section level.

If a future feature requires student-level data, it will require:
1. A separate access request to ITS
2. Updated FERPA review
3. New row-level-security policies
4. User consent flow where applicable
