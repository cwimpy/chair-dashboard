// Provenance tracks where every number came from and when.
// This is shown to users on every metric so they can judge trust.

export type SourceKind = 'manual' | 'csv' | 'ellucian';

export interface Provenance {
  kind: SourceKind;
  label: string;            // "Manual entry" | "IR Export 2026-03-12" | "Live: Banner"
  fetchedAt: string;        // ISO timestamp
  enteredBy?: string;       // for manual entries
  sourceFile?: string;      // for CSV uploads
  endpoint?: string;        // for Ellucian — which Ethos endpoint
  notes?: string;
}

export interface MetricValue<T = number> {
  value: T;
  provenance: Provenance;
}

export interface TimeSeriesPoint {
  term: string;             // "F24", "S25", "F25", etc.
  value: number;
}

export interface SectionMetric {
  sectionId: string;
  courseCode: string;       // "POSC 2103"
  title: string;
  instructor: string;
  capacity: number;
  enrolled: number;
  fillRate: number;
  term: string;
}

export interface FacultyLoadMetric {
  facultyId: string;
  name: string;
  rank: string;
  scheduledCredits: number;
  targetCredits: number;
  sections: number;
}

export interface MajorsBreakdown {
  program: string;            // "Political Science BA", "Criminology BA"
  count: number;
}

export interface ResearchProductivity {
  publicationsThisAY: number;
  publicationsPriorAY: number;
  activeGrants: number;
  externalFundingUSD: number;            // this AY, total
  externalFundingPriorAYUSD: number;
  proposalsSubmitted: number;
  proposalsFunded: number;
  topProducers?: FacultyResearchRow[];   // optional ranked list
}

export interface FacultyResearchRow {
  facultyId: string;
  name: string;
  publications: number;
  externalFundingUSD: number;
}

export interface UnitSummary {
  unitId: string;
  unitName: string;
  enrollmentTotal: MetricValue;
  studentCreditHours: MetricValue;
  averageFillRate: MetricValue;
  facultyHeadcount: MetricValue;
  graduationRate: MetricValue;            // 6-yr, 0–1
  retentionRate: MetricValue;             // freshman-to-sophomore, 0–1
  dfwRate: MetricValue;                   // percent D/F/W in dept courses, 0–1
  facultyStudentRatio: MetricValue;       // students per faculty (e.g. 18.2 → 1:18)
  declaredMajors: MetricValue<MajorsBreakdown[]>;
  enrollmentTrend: MetricValue<TimeSeriesPoint[]>;
  research: MetricValue<ResearchProductivity>;
}
