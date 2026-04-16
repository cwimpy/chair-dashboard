import type { MetricValue, ResearchProductivity as Research } from '@/types/metrics';
import { ProvenanceBadge } from './ProvenanceBadge';
import { FileText, Landmark, Award, TrendingUp, TrendingDown } from 'lucide-react';
import clsx from 'clsx';

interface Props {
  metric: MetricValue<Research>;
}

function fmtUSD(value: number): string {
  if (value >= 1_000_000) return `$${(value / 1_000_000).toFixed(2)}M`;
  if (value >= 10_000) return `$${(value / 1_000).toFixed(0)}K`;
  if (value >= 1_000) return `$${(value / 1_000).toFixed(1)}K`;
  return `$${value.toLocaleString()}`;
}

function pctChange(current: number, prior: number): number {
  if (prior === 0) return current > 0 ? 100 : 0;
  return ((current - prior) / prior) * 100;
}

export function ResearchProductivity({ metric }: Props) {
  const r = metric.value;
  const pubChange = pctChange(r.publicationsThisAY, r.publicationsPriorAY);
  const fundingChange = pctChange(r.externalFundingUSD, r.externalFundingPriorAYUSD);
  const funded = r.proposalsSubmitted > 0 ? r.proposalsFunded / r.proposalsSubmitted : 0;

  const maxProducerPubs = r.topProducers?.reduce((m, p) => Math.max(m, p.publications), 0) ?? 0;
  const maxProducerFunding = r.topProducers?.reduce((m, p) => Math.max(m, p.externalFundingUSD), 0) ?? 0;

  return (
    <section className="card p-0 overflow-hidden">
      <div className="px-6 pt-5 pb-4 border-b border-hairline flex items-start justify-between">
        <div>
          <div className="kicker mb-1">Research</div>
          <h3 className="font-display text-[24px] text-ink tracking-tight-dash leading-tight">
            Publications &amp; <span className="display-italic">external funding</span>
          </h3>
          <p className="text-xs text-muted mt-1">
            Academic year 2025–26 to date
          </p>
        </div>
        <ProvenanceBadge provenance={metric.provenance} size="md" />
      </div>

      {/* Headline stats */}
      <div className="grid grid-cols-3 divide-x divide-hairline border-b border-hairline">
        <ResearchStat
          Icon={FileText}
          kicker="Publications"
          value={r.publicationsThisAY}
          priorLabel={`${r.publicationsPriorAY} last AY`}
          change={pubChange}
        />
        <ResearchStat
          Icon={Landmark}
          kicker="External funding"
          display={fmtUSD(r.externalFundingUSD)}
          priorLabel={`${fmtUSD(r.externalFundingPriorAYUSD)} last AY`}
          change={fundingChange}
        />
        <ResearchStat
          Icon={Award}
          kicker="Active grants"
          value={r.activeGrants}
          priorLabel={`${r.proposalsFunded}/${r.proposalsSubmitted} proposals funded · ${(funded * 100).toFixed(0)}%`}
        />
      </div>

      {/* Per-faculty ledger */}
      {r.topProducers && r.topProducers.length > 0 && (
        <div>
          <div className="px-6 pt-4 pb-3 flex items-center justify-between">
            <div className="kicker">By faculty</div>
            <span className="text-[11px] text-muted-soft">{r.topProducers.length} producers</span>
          </div>
          <ul className="divide-y divide-hairline">
            {[...r.topProducers]
              .sort((a, b) => b.publications - a.publications || b.externalFundingUSD - a.externalFundingUSD)
              .map((p) => (
                <li
                  key={p.facultyId}
                  className="px-6 py-3 grid grid-cols-12 items-center gap-4 hover:bg-surface-sunken/50 transition-colors"
                >
                  <div className="col-span-4 text-sm font-medium text-ink truncate">
                    {p.name}
                  </div>

                  {/* Publications bar */}
                  <div className="col-span-4">
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-mono tabular-nums text-muted w-5 text-right">
                        {p.publications}
                      </span>
                      <div className="flex-1 bar-track" style={{ height: 4 }}>
                        <div
                          className="bar-fill bar-fill-ink"
                          style={{
                            width: `${maxProducerPubs > 0 ? (p.publications / maxProducerPubs) * 100 : 0}%`,
                          }}
                        />
                      </div>
                      <span className="text-[10px] text-muted-soft w-12">pubs</span>
                    </div>
                  </div>

                  {/* Funding bar */}
                  <div className="col-span-4">
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-mono tabular-nums text-muted w-14 text-right">
                        {fmtUSD(p.externalFundingUSD)}
                      </span>
                      <div className="flex-1 bar-track" style={{ height: 4 }}>
                        <div
                          className="bar-fill bar-fill-red"
                          style={{
                            width: `${
                              maxProducerFunding > 0
                                ? (p.externalFundingUSD / maxProducerFunding) * 100
                                : 0
                            }%`,
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </li>
              ))}
          </ul>
        </div>
      )}
    </section>
  );
}

function ResearchStat({
  Icon,
  kicker,
  value,
  display,
  priorLabel,
  change,
}: {
  Icon: typeof FileText;
  kicker: string;
  value?: number;
  display?: string;
  priorLabel?: string;
  change?: number;
}) {
  const showChange = typeof change === 'number';
  const positive = showChange && change! >= 0;
  return (
    <div className="px-5 py-4">
      <div className="flex items-center gap-2 mb-2">
        <Icon className="h-3.5 w-3.5 text-muted" strokeWidth={2} />
        <span className="kicker">{kicker}</span>
      </div>
      <div className="flex items-baseline gap-2">
        <span className="hero-num text-[32px] text-ink">
          {display ?? value?.toLocaleString() ?? '—'}
        </span>
        {showChange && (
          <span
            className={clsx(
              'inline-flex items-center gap-0.5 text-[11px] font-semibold tabular-nums',
              positive ? 'text-emerald-700' : 'text-astate-red'
            )}
          >
            {positive ? (
              <TrendingUp className="h-3 w-3" strokeWidth={2.4} />
            ) : (
              <TrendingDown className="h-3 w-3" strokeWidth={2.4} />
            )}
            {Math.abs(change!).toFixed(0)}%
          </span>
        )}
      </div>
      {priorLabel && <div className="text-[11px] text-muted-soft mt-1.5">{priorLabel}</div>}
    </div>
  );
}
