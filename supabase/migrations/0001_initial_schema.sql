-- Chair & Dean Dashboard — initial schema
-- Run via: supabase db push

-- ============================================================================
-- Reference tables
-- ============================================================================

create table units (
  id text primary key,                     -- 'GLP', 'HIST', etc.
  name text not null,
  college text not null,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table terms (
  code text primary key,                   -- 'F25', 'S26'
  label text not null,                     -- 'Fall 2025'
  start_date date not null,
  end_date date not null,
  is_current boolean not null default false
);

-- ============================================================================
-- Roles & access
-- ============================================================================

create type user_role as enum ('chair', 'dean', 'its', 'ir', 'faculty', 'admin');

create table user_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  display_name text not null,
  role user_role not null,
  unit_id text references units(id),       -- chairs scoped to one unit
  college text,                            -- deans scoped to a college
  created_at timestamptz not null default now()
);

-- ============================================================================
-- Provenance: the source-of-truth for where any number came from
-- ============================================================================

create type source_kind as enum ('manual', 'csv', 'ellucian');

create table csv_uploads (
  id uuid primary key default gen_random_uuid(),
  unit_id text not null references units(id),
  term text not null references terms(code),
  filename text not null,
  uploaded_by uuid not null references user_profiles(id),
  uploaded_at timestamptz not null default now(),
  row_count integer,
  notes text
);

-- ============================================================================
-- Metric tables — every row carries source + provenance fields
-- ============================================================================

create table unit_summaries (
  id uuid primary key default gen_random_uuid(),
  unit_id text not null references units(id),
  unit_name text not null,
  term text not null references terms(code),
  source source_kind not null,
  upload_id uuid references csv_uploads(id),    -- null for manual / ellucian
  enrollment_total integer not null,
  student_credit_hours integer not null,
  average_fill_rate numeric(4,3) not null,
  faculty_headcount integer not null,
  enrollment_trend jsonb not null default '[]',
  entered_by text not null,                     -- email or 'ethos-system'
  created_at timestamptz not null default now(),
  notes text,
  unique (unit_id, term, source, upload_id)
);

create table sections (
  id uuid primary key default gen_random_uuid(),
  unit_id text not null references units(id),
  term text not null references terms(code),
  source source_kind not null,
  upload_id uuid references csv_uploads(id),
  section_id text not null,                     -- 'POSC-2103-001'
  course_code text not null,
  title text not null,
  instructor text not null,
  capacity integer not null,
  enrolled integer not null,
  fill_rate numeric(4,3) generated always as (
    case when capacity > 0 then enrolled::numeric / capacity else 0 end
  ) stored,
  entered_by text not null,
  created_at timestamptz not null default now()
);

create index sections_unit_term_idx on sections (unit_id, term);

create table faculty_load (
  id uuid primary key default gen_random_uuid(),
  unit_id text not null references units(id),
  term text not null references terms(code),
  source source_kind not null,
  upload_id uuid references csv_uploads(id),
  faculty_id text not null,
  name text not null,
  rank text not null,
  scheduled_credits numeric(4,1) not null,
  target_credits numeric(4,1) not null,
  sections integer not null,
  entered_by text not null,
  created_at timestamptz not null default now()
);

-- ============================================================================
-- Manual entries — chair-entered data points for metrics without system feeds
-- ============================================================================

create table manual_entries (
  id uuid primary key default gen_random_uuid(),
  unit_id text not null references units(id),
  term text not null references terms(code),
  metric text not null,                         -- 'faculty_headcount', 'majors', etc.
  value numeric not null,
  notes text,
  entered_by uuid not null references user_profiles(id),
  created_at timestamptz not null default now()
);

create index manual_entries_unit_term_metric_idx on manual_entries (unit_id, term, metric);

-- ============================================================================
-- Audit log — every read of an Ellucian endpoint, every manual edit
-- ============================================================================

create table audit_log (
  id bigserial primary key,
  occurred_at timestamptz not null default now(),
  actor uuid references user_profiles(id),
  action text not null,                         -- 'manual.create', 'ethos.fetch', etc.
  target text,                                  -- unit_id, endpoint, etc.
  metadata jsonb not null default '{}'
);

-- ============================================================================
-- Row-Level Security
-- ============================================================================

alter table user_profiles enable row level security;
alter table unit_summaries enable row level security;
alter table sections enable row level security;
alter table faculty_load enable row level security;
alter table manual_entries enable row level security;
alter table csv_uploads enable row level security;
alter table audit_log enable row level security;

-- Chairs see their own unit. Deans see units in their college. Admins/IR/ITS see all.
create policy "chairs see own unit" on unit_summaries for select using (
  exists (
    select 1 from user_profiles p where p.id = auth.uid()
    and (
      p.role in ('admin', 'ir', 'its', 'dean')
      or (p.role = 'chair' and p.unit_id = unit_summaries.unit_id)
    )
  )
);

create policy "deans scoped to college" on unit_summaries for select using (
  exists (
    select 1 from user_profiles p
    join units u on u.id = unit_summaries.unit_id
    where p.id = auth.uid()
    and p.role = 'dean'
    and p.college = u.college
  )
);

-- Apply equivalent policies to sections, faculty_load, manual_entries.
-- (Repeated here in production migrations; omitted for brevity in POC.)
