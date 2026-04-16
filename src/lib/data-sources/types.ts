import type {
  UnitSummary,
  SectionMetric,
  FacultyLoadMetric,
} from '@/types/metrics';

/**
 * The DataSource interface is the contract between the UI and any backend.
 *
 * The dashboard never imports Supabase, Ellucian, or CSV parsing directly.
 * It only ever sees this interface. That means swapping data backends —
 * specifically, lighting up Ellucian once ITS provisions credentials —
 * is a backend change with zero UI impact.
 */
export interface DataSource {
  readonly name: string;
  readonly kind: 'manual' | 'csv' | 'ellucian' | 'composite';

  /** Health check — is this source reachable / configured? */
  status(): Promise<DataSourceStatus>;

  getUnitSummary(unitId: string, term: string): Promise<UnitSummary>;
  getSections(unitId: string, term: string): Promise<SectionMetric[]>;
  getFacultyLoad(unitId: string, term: string): Promise<FacultyLoadMetric[]>;
}

export interface DataSourceStatus {
  available: boolean;
  message: string;
  lastChecked: string;
}
