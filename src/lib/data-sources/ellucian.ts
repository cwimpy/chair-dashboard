import type { DataSource, DataSourceStatus } from './types';
import type {
  UnitSummary,
  SectionMetric,
  FacultyLoadMetric,
  Provenance,
} from '@/types/metrics';

/**
 * Ellucian Ethos data source.
 *
 * STATUS: Stubbed. Awaiting:
 *   1. ETHOS_CLIENT_ID + ETHOS_CLIENT_SECRET from A-State ITS
 *   2. ETHOS_BASE_URL (typically https://integrate.elluciancloud.com)
 *   3. Approved scopes on /sections, /courses, /persons, /academic-periods
 *
 * Once those env vars are present, `isConfigured()` returns true and the
 * dashboard will route Ellucian-eligible requests here automatically.
 *
 * The Ethos API is OAuth2 client-credentials. Tokens last ~5 minutes; we
 * cache and refresh transparently. All requests are read-only.
 *
 * Reference: https://resources.elluciancloud.com/bundle/ethos_design_center/page/c_overview_of_ethos_integration.html
 */

interface EthosToken {
  token: string;
  expiresAt: number;
}

export class EllucianDataSource implements DataSource {
  readonly name = 'Ellucian Banner (via Ethos)';
  readonly kind = 'ellucian' as const;

  private cachedToken: EthosToken | null = null;
  private readonly baseUrl = import.meta.env.VITE_ETHOS_BASE_URL;
  private readonly clientId = import.meta.env.VITE_ETHOS_CLIENT_ID;
  private readonly clientSecret = import.meta.env.VITE_ETHOS_CLIENT_SECRET;

  isConfigured(): boolean {
    return Boolean(this.baseUrl && this.clientId && this.clientSecret);
  }

  async status(): Promise<DataSourceStatus> {
    if (!this.isConfigured()) {
      return {
        available: false,
        message: 'Pending ITS credential provisioning (see docs/ellucian-access-request.md)',
        lastChecked: new Date().toISOString(),
      };
    }
    try {
      await this.token();
      return {
        available: true,
        message: 'Authenticated against Ethos',
        lastChecked: new Date().toISOString(),
      };
    } catch (err) {
      return {
        available: false,
        message: err instanceof Error ? err.message : 'Unknown error',
        lastChecked: new Date().toISOString(),
      };
    }
  }

  private async token(): Promise<string> {
    if (this.cachedToken && this.cachedToken.expiresAt > Date.now() + 30_000) {
      return this.cachedToken.token;
    }
    // Real implementation: POST to /auth with Basic auth header
    // const res = await fetch(`${this.baseUrl}/auth`, { ... });
    // const { access_token, expires_in } = await res.json();
    throw new Error('Ethos client not provisioned');
  }

  private provenance(endpoint: string): Provenance {
    return {
      kind: 'ellucian',
      label: 'Live: Banner',
      fetchedAt: new Date().toISOString(),
      endpoint,
    };
  }

  async getUnitSummary(unitId: string, term: string): Promise<UnitSummary> {
    // When wired up, this aggregates from /sections + /persons:
    //
    //   const sections = await this.fetch(`/sections?academicPeriod=${term}&owningInstitutionUnit=${unitId}`);
    //   const faculty = await this.fetch(`/persons?employeeRoles=faculty&unit=${unitId}`);
    //   return aggregateSummary(sections, faculty);
    //
    // The shape returned must match the manual/CSV implementations exactly.
    void term;
    void unitId;
    void this.provenance('/sections');
    throw new Error('Ellucian source not yet provisioned');
  }

  async getSections(_unitId: string, _term: string): Promise<SectionMetric[]> {
    throw new Error('Ellucian source not yet provisioned');
  }

  async getFacultyLoad(_unitId: string, _term: string): Promise<FacultyLoadMetric[]> {
    throw new Error('Ellucian source not yet provisioned');
  }
}
