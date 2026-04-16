import type { MetricValue, MajorsBreakdown as Row } from '@/types/metrics';
import { ProvenanceBadge } from './ProvenanceBadge';

interface Props {
  metric: MetricValue<Row[]>;
}

// Modern series of accent tones for the bars
const tones = [
  'bar-fill-red',
  'bar-fill-ink',
  'bar-fill-emerald',
  'bar-fill-amber',
  'bar-fill-ink',
];

export function MajorsBreakdown({ metric }: Props) {
  const rows = [...metric.value].sort((a, b) => b.count - a.count);
  const total = rows.reduce((sum, r) => sum + r.count, 0);
  const max = rows.length > 0 ? rows[0].count : 0;

  return (
    <section className="card p-0 h-full flex flex-col overflow-hidden">
      <div className="px-6 pt-5 pb-4 border-b border-hairline flex items-start justify-between">
        <div>
          <div className="kicker mb-1">Declared majors</div>
          <h3 className="font-display text-[24px] text-ink tracking-tight-dash leading-tight">
            The <span className="display-italic">program mix</span>
          </h3>
        </div>
        <ProvenanceBadge provenance={metric.provenance} />
      </div>

      <div className="px-6 py-4 border-b border-hairline flex items-baseline justify-between">
        <span className="kicker">Total declared</span>
        <div className="flex items-baseline gap-1.5">
          <span className="hero-num text-3xl text-ink">{total.toLocaleString()}</span>
          <span className="text-[11px] text-muted-soft">students</span>
        </div>
      </div>

      <ul className="divide-y divide-hairline flex-1">
        {rows.map((r, i) => {
          const share = total > 0 ? r.count / total : 0;
          const barWidth = max > 0 ? (r.count / max) * 100 : 0;
          return (
            <li key={r.program} className="px-6 py-3.5">
              <div className="flex items-baseline justify-between mb-2 gap-2">
                <span className="text-sm font-medium text-ink truncate">
                  {r.program}
                </span>
                <div className="flex items-baseline gap-2 shrink-0">
                  <span className="text-base font-bold text-ink tabular-nums leading-none">
                    {r.count}
                  </span>
                  <span className="text-[11px] text-muted-soft tabular-nums">
                    {(share * 100).toFixed(0)}%
                  </span>
                </div>
              </div>
              <div className="bar-track" style={{ height: 4 }}>
                <div
                  className={`bar-fill ${tones[i % tones.length]}`}
                  style={{ width: `${barWidth}%` }}
                />
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
