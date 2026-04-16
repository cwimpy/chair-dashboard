import type { DataSource, DataSourceStatus } from './types';
import type {
  UnitSummary,
  SectionMetric,
  FacultyLoadMetric,
  Provenance,
} from '@/types/metrics';
import { supabase, supabaseConfigured } from '@/lib/supabase';

/**
 * Manual data source. Reads chair-entered data from Supabase.
 * Every value tagged with provenance showing who entered it and when.
 */
export class ManualDataSource implements DataSource {
  readonly name = 'Manual entry';
  readonly kind = 'manual' as const;

  async status(): Promise<DataSourceStatus> {
    if (!supabaseConfigured) {
      return {
        available: false,
        message: 'Supabase not configured (set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY)',
        lastChecked: new Date().toISOString(),
      };
    }
    try {
      const { error } = await supabase.from('manual_entries').select('id').limit(1);
      return {
        available: !error,
        message: error ? `Supabase error: ${error.message}` : 'Connected',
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

  private provenance(row: { entered_by: string; created_at: string; notes?: string }): Provenance {
    return {
      kind: 'manual',
      label: 'Manual entry',
      fetchedAt: row.created_at,
      enteredBy: row.entered_by,
      notes: row.notes,
    };
  }

  async getUnitSummary(unitId: string, term: string): Promise<UnitSummary> {
    const { data, error } = await supabase
      .from('unit_summaries')
      .select('*')
      .eq('unit_id', unitId)
      .eq('term', term)
      .eq('source', 'manual')
      .single();

    if (error || !data) throw new Error(`No manual data for ${unitId} / ${term}`);

    const prov = this.provenance(data);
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
    const { data, error } = await supabase
      .from('sections')
      .select('*')
      .eq('unit_id', unitId)
      .eq('term', term)
      .eq('source', 'manual');
    if (error) throw error;
    return (data ?? []) as SectionMetric[];
  }

  async getFacultyLoad(unitId: string, term: string): Promise<FacultyLoadMetric[]> {
    const { data, error } = await supabase
      .from('faculty_load')
      .select('*')
      .eq('unit_id', unitId)
      .eq('term', term)
      .eq('source', 'manual');
    if (error) throw error;
    return (data ?? []) as FacultyLoadMetric[];
  }
}
