import type { DataSource, DataSourceStatus } from './types';
import type {
  UnitSummary,
  SectionMetric,
  FacultyLoadMetric,
} from '@/types/metrics';
import { EllucianDataSource } from './ellucian';
import { CsvDataSource } from './csv';
import { ManualDataSource } from './manual';

/**
 * The composite source is what the UI actually uses.
 *
 * Priority order: Ellucian (live) → CSV (recent IR export) → Manual (chair entry).
 *
 * For each request, it tries sources in order and returns the first that succeeds.
 * Provenance flows through unchanged, so the UI shows users exactly which source
 * answered the question.
 *
 * This is the magic that lets the dashboard work today AND get better when
 * Ellucian access lands, without any UI changes.
 */
export class CompositeDataSource implements DataSource {
  readonly name = 'Composite (best available)';
  readonly kind = 'composite' as const;

  private readonly sources: DataSource[];

  constructor() {
    const ellucian = new EllucianDataSource();
    this.sources = [
      ...(ellucian.isConfigured() ? [ellucian] : []),
      new CsvDataSource(),
      new ManualDataSource(),
    ];
  }

  async status(): Promise<DataSourceStatus> {
    const statuses = await Promise.all(this.sources.map((s) => s.status()));
    const available = statuses.filter((s) => s.available).length;
    return {
      available: available > 0,
      message: `${available}/${this.sources.length} sources available`,
      lastChecked: new Date().toISOString(),
    };
  }

  async allStatuses(): Promise<{ source: DataSource; status: DataSourceStatus }[]> {
    return Promise.all(
      this.sources.map(async (source) => ({ source, status: await source.status() }))
    );
  }

  private async tryEach<T>(fn: (s: DataSource) => Promise<T>): Promise<T> {
    let lastErr: unknown;
    for (const source of this.sources) {
      try {
        return await fn(source);
      } catch (err) {
        lastErr = err;
      }
    }
    throw lastErr ?? new Error('No data source returned a value');
  }

  getUnitSummary(unitId: string, term: string): Promise<UnitSummary> {
    return this.tryEach((s) => s.getUnitSummary(unitId, term));
  }

  getSections(unitId: string, term: string): Promise<SectionMetric[]> {
    return this.tryEach((s) => s.getSections(unitId, term));
  }

  getFacultyLoad(unitId: string, term: string): Promise<FacultyLoadMetric[]> {
    return this.tryEach((s) => s.getFacultyLoad(unitId, term));
  }
}

// Singleton — the rest of the app imports this.
export const dataSource = new CompositeDataSource();
