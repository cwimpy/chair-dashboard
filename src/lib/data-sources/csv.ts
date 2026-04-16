import type { DataSource, DataSourceStatus } from './types';
import type {
  UnitSummary,
  SectionMetric,
  FacultyLoadMetric,
  Provenance,
} from '@/types/metrics';
import { supabase, supabaseConfigured } from '@/lib/supabase';

/**
 * CSV data source. Reads from IR-uploaded CSV exports stored in Supabase.
 *
 * The shape of these CSVs is documented in /sample-data/README.md so that
 * Institutional Research can produce them in a stable format.
 */
export class CsvDataSource implements DataSource {
  readonly name = 'IR CSV upload';
  readonly kind = 'csv' as const;

  async status(): Promise<DataSourceStatus> {
    if (!supabaseConfigured) {
      return {
        available: false,
        message: 'Supabase not configured (set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY)',
        lastChecked: new Date().toISOString(),
      };
    }
    try {
      const { count, error } = await supabase
        .from('csv_uploads')
        .select('*', { count: 'exact', head: true });
      return {
        available: !error,
        message: error ? error.message : `${count ?? 0} uploads on file`,
        lastChecked: new Date().toISOString(),
      };
    } catch (err) {
      return {
        available: false,
        message: err instanceof Error ? err.message : 'Connection failed',
        lastChecked: new Date().toISOString(),
      };
    }
  }

  private async latestUpload(unitId: string, term: string) {
    const { data } = await supabase
      .from('csv_uploads')
      .select('id, filename, uploaded_at, uploaded_by')
      .eq('unit_id', unitId)
      .eq('term', term)
      .order('uploaded_at', { ascending: false })
      .limit(1)
      .single();
    return data;
  }

  private provenance(upload: { filename: string; uploaded_at: string; uploaded_by: string }): Provenance {
    return {
      kind: 'csv',
      label: `IR Export ${upload.uploaded_at.slice(0, 10)}`,
      fetchedAt: upload.uploaded_at,
      enteredBy: upload.uploaded_by,
      sourceFile: upload.filename,
    };
  }

  async getUnitSummary(unitId: string, term: string): Promise<UnitSummary> {
    const upload = await this.latestUpload(unitId, term);
    if (!upload) throw new Error(`No CSV upload for ${unitId} / ${term}`);

    const { data, error } = await supabase
      .from('unit_summaries')
      .select('*')
      .eq('upload_id', upload.id)
      .single();
    if (error || !data) throw error ?? new Error('Empty CSV');

    const prov = this.provenance(upload);
    return {
      unitId: data.unit_id,
      unitName: data.unit_name,
      enrollmentTotal: { value: data.enrollment_total, provenance: prov },
      studentCreditHours: { value: data.student_credit_hours, provenance: prov },
      averageFillRate: { value: data.average_fill_rate, provenance: prov },
      facultyHeadcount: { value: data.faculty_headcount, provenance: prov },
      graduationRate: { value: data.graduation_rate ?? 0, provenance: prov },
      retentionRate: { value: data.retention_rate ?? 0, provenance: prov },
      dfwRate: { value: data.dfw_rate ?? 0, provenance: prov },
      facultyStudentRatio: { value: data.faculty_student_ratio ?? 0, provenance: prov },
      research: {
        value: data.research ?? {
          publicationsThisAY: 0,
          publicationsPriorAY: 0,
          activeGrants: 0,
          externalFundingUSD: 0,
          externalFundingPriorAYUSD: 0,
          proposalsSubmitted: 0,
          proposalsFunded: 0,
        },
        provenance: prov,
      },
      declaredMajors: { value: data.declared_majors ?? [], provenance: prov },
      enrollmentTrend: { value: data.enrollment_trend ?? [], provenance: prov },
    };
  }

  async getSections(unitId: string, term: string): Promise<SectionMetric[]> {
    const upload = await this.latestUpload(unitId, term);
    if (!upload) return [];
    const { data } = await supabase
      .from('sections')
      .select('*')
      .eq('upload_id', upload.id);
    return (data ?? []) as SectionMetric[];
  }

  async getFacultyLoad(unitId: string, term: string): Promise<FacultyLoadMetric[]> {
    const upload = await this.latestUpload(unitId, term);
    if (!upload) return [];
    const { data } = await supabase
      .from('faculty_load')
      .select('*')
      .eq('upload_id', upload.id);
    return (data ?? []) as FacultyLoadMetric[];
  }
}
