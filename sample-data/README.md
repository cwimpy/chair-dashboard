# Sample Data — CSV Schema Reference

This directory documents the CSV format the dashboard expects from Institutional
Research exports. Stable schemas here mean IR can produce these files on a
standing schedule without coordination overhead.

## Files

### `unit_summary.csv`

One row per (unit, term).

| Column                 | Type    | Notes                          |
|------------------------|---------|--------------------------------|
| unit_id                | string  | Banner department code         |
| unit_name              | string  | Human-readable name            |
| term                   | string  | Banner term code (e.g. 202610) |
| enrollment_total       | integer | Headcount                      |
| student_credit_hours   | integer | Total SCH                      |
| average_fill_rate      | numeric | 0.000–1.000                    |
| faculty_headcount      | integer | Active faculty in unit         |

### `sections.csv`

One row per section.

| Column        | Type    | Notes                              |
|---------------|---------|------------------------------------|
| unit_id       | string  | Banner department code             |
| term          | string  | Banner term code                   |
| section_id    | string  | e.g. `POSC-2103-001`               |
| course_code   | string  | e.g. `POSC 2103`                   |
| title         | string  | Course title                       |
| instructor    | string  | Primary instructor name            |
| capacity      | integer | Section enrollment cap             |
| enrolled      | integer | Current enrolled count             |

### `faculty_load.csv`

One row per faculty member per term.

| Column             | Type    | Notes                         |
|--------------------|---------|-------------------------------|
| unit_id            | string  | Primary department            |
| term               | string  | Banner term code              |
| faculty_id         | string  | Banner ID or anonymized       |
| name               | string  | "Last, First"                 |
| rank               | string  | Professor / Associate / etc.  |
| scheduled_credits  | numeric | Credits assigned this term    |
| target_credits     | numeric | Contractual target            |
| sections           | integer | Section count                 |

## Refresh cadence

Recommended: weekly during the term, daily during registration.
