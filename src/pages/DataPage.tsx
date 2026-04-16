import { DataSourcesPanel } from '@/components/DataSourcesPanel';
import { ExternalLink, Database, FileSpreadsheet, PencilLine, Settings, ArrowRight } from 'lucide-react';
import { supabaseConfigured } from '@/lib/supabase';
import clsx from 'clsx';

function StatusChip({ ready, readyLabel, pendingLabel }: { ready: boolean; readyLabel: string; pendingLabel: string }) {
  return (
    <span className={clsx('chip', ready ? 'chip-emerald' : 'chip-red')}>
      <span className={clsx('status-dot', ready ? 'status-dot-live' : 'bg-astate-red')} />
      {ready ? readyLabel : pendingLabel}
    </span>
  );
}

export function DataPage() {
  const ethosConfigured = Boolean(
    import.meta.env.VITE_ETHOS_CLIENT_ID && import.meta.env.VITE_ETHOS_CLIENT_SECRET
  );
  const needsSetup = !supabaseConfigured || !ethosConfigured;

  return (
    <div className="max-w-5xl mx-auto px-8 py-10">
      <div className="anim-rise mb-8">
        <div className="flex items-center gap-3 mb-3">
          <span className="accent-bar" />
          <span className="kicker">Data architecture</span>
        </div>
        <h2 className="headline text-[52px] text-ink">
          Where the <span className="display-italic font-normal">numbers</span> come from
        </h2>
        <p className="mt-3 text-[15px] text-muted max-w-2xl leading-relaxed">
          Every metric flows through a single data-source abstraction. The
          composite tries each source in priority order — Banner first, then
          IR exports, then manual entry — and tags each figure with its
          provenance so you always know where it originated.
        </p>
      </div>

      {needsSetup && (
        <section className="anim-rise d-1 mb-8 card p-6 border-l-[3px] border-l-astate-red bg-gradient-to-br from-white to-astate-red/[0.02]">
          <div className="flex items-start gap-4">
            <div className="h-10 w-10 rounded-lg bg-red-sheen flex items-center justify-center shadow-red-glow shrink-0">
              <Settings className="h-4 w-4 text-white" strokeWidth={2.2} />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="font-display text-[26px] text-ink tracking-tight-dash leading-tight">
                  Running on <span className="display-italic">demo data</span>
                </h3>
                <span className="chip chip-red">Setup required</span>
              </div>
              <p className="text-sm text-muted leading-relaxed mb-5 max-w-2xl">
                The dashboard currently shows a representative dataset for
                Government, Law &amp; Policy. To connect real backends, copy{' '}
                <code className="font-mono text-[11px] bg-surface-sunken border border-hairline px-1.5 py-0.5 rounded">
                  .env.example
                </code>{' '}
                to{' '}
                <code className="font-mono text-[11px] bg-surface-sunken border border-hairline px-1.5 py-0.5 rounded">
                  .env.local
                </code>{' '}
                and restart the dev server.
              </p>
              <div className="space-y-3">
                <div className="flex items-start gap-4 py-3 border-t border-hairline">
                  <div className="shrink-0 w-20">
                    <StatusChip ready={supabaseConfigured} readyLabel="ready" pendingLabel="missing" />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-semibold text-ink">Supabase</div>
                    <div className="text-xs text-muted mt-1 leading-relaxed">
                      Create a free project at supabase.com, then set{' '}
                      <code className="font-mono text-[11px] bg-surface-sunken px-1 rounded">VITE_SUPABASE_URL</code> and{' '}
                      <code className="font-mono text-[11px] bg-surface-sunken px-1 rounded">VITE_SUPABASE_ANON_KEY</code>.
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-4 py-3 border-t border-hairline">
                  <div className="shrink-0 w-20">
                    <StatusChip ready={ethosConfigured} readyLabel="ready" pendingLabel="pending its" />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-semibold text-ink">Ellucian Ethos</div>
                    <div className="text-xs text-muted mt-1 leading-relaxed">
                      Requires A-State ITS approval. See{' '}
                      <code className="font-mono text-[11px] bg-surface-sunken px-1 rounded">docs/ellucian-access-request.md</code>.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="anim-rise d-2 mb-8">
        <DataSourcesPanel />
      </section>

      <section className="anim-rise d-3 mb-8">
        <div className="flex items-center gap-3 mb-5">
          <span className="accent-bar" />
          <div>
            <div className="kicker mb-0.5">The stack</div>
            <h3 className="font-display text-[28px] text-ink leading-tight tracking-tight-dash">
              How sources <span className="display-italic">compose</span>
            </h3>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-4">
          <SourceCard
            Icon={Database}
            kicker="Primary"
            name="Ellucian Ethos"
            description="OAuth2 read-only client. Sections, courses, faculty, and academic-period endpoints. No student PII."
            tone="emerald"
          />
          <SourceCard
            Icon={FileSpreadsheet}
            kicker="Fallback"
            name="IR CSV uploads"
            description="Drop in IR-produced exports. Schema documented in /sample-data."
            tone="slate"
          />
          <SourceCard
            Icon={PencilLine}
            kicker="Gap-fill"
            name="Manual entry"
            description="Chair-entered data points where no system feed exists. Tagged with username and timestamp."
            tone="amber"
          />
        </div>
      </section>

      <section className="anim-rise d-4 card p-6 bg-gradient-to-br from-white to-surface-sunken/40">
        <div className="flex items-start justify-between gap-6">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <span className="kicker kicker-red">For ITS / IR</span>
            </div>
            <h3 className="font-display text-[26px] text-ink leading-tight tracking-tight-dash mb-2">
              The access <span className="display-italic">request</span>
            </h3>
            <p className="text-sm text-muted leading-relaxed max-w-xl mb-4">
              The Ellucian access bundle — network egress, scopes, FERPA
              posture, retention policy — is documented in the repository at:
            </p>
            <code className="inline-block font-mono text-[12px] text-ink bg-surface-sunken border border-hairline px-3 py-2 rounded mb-4">
              docs/ellucian-access-request.md
            </code>
            <div>
              <a
                href="#"
                className="inline-flex items-center gap-2 text-sm font-semibold text-astate-red hover:gap-3 transition-all"
              >
                Open access request document
                <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
                <ExternalLink className="h-3.5 w-3.5 opacity-60" strokeWidth={2} />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function SourceCard({
  Icon,
  kicker,
  name,
  description,
  tone,
}: {
  Icon: typeof Database;
  kicker: string;
  name: string;
  description: string;
  tone: 'emerald' | 'slate' | 'amber';
}) {
  const toneMap = {
    emerald: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    slate: 'bg-slate-50 text-slate-700 border-slate-200',
    amber: 'bg-amber-50 text-amber-700 border-amber-200',
  };
  return (
    <div className="card p-5 card-lift">
      <div className={clsx('inline-flex h-9 w-9 rounded-lg border items-center justify-center mb-4', toneMap[tone])}>
        <Icon className="h-4 w-4" strokeWidth={2} />
      </div>
      <div className="kicker mb-1">{kicker}</div>
      <div className="text-base font-bold text-ink mb-2 tracking-tight-dash">{name}</div>
      <p className="text-xs text-muted leading-relaxed">{description}</p>
    </div>
  );
}
