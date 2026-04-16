import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceDot,
} from 'recharts';
import type { MetricValue, TimeSeriesPoint } from '@/types/metrics';
import { ProvenanceBadge } from './ProvenanceBadge';
import { TrendingUp, TrendingDown } from 'lucide-react';
import clsx from 'clsx';

interface Props {
  metric: MetricValue<TimeSeriesPoint[]>;
}

export function EnrollmentTrend({ metric }: Props) {
  const data = metric.value;
  const latest = data[data.length - 1];
  const first = data[0];
  const pct = first && latest ? ((latest.value - first.value) / first.value) * 100 : 0;
  const positive = pct >= 0;
  const max = data.reduce((m, p) => Math.max(m, p.value), 0);
  const min = data.reduce((m, p) => Math.min(m, p.value), Infinity);

  return (
    <section className="card p-0 overflow-hidden">
      <div className="px-6 pt-5 pb-4 border-b border-hairline flex items-start justify-between">
        <div>
          <div className="kicker mb-1">Enrollment trend</div>
          <h3 className="font-display text-[24px] text-ink tracking-tight-dash leading-tight">
            Six-term <span className="display-italic">headcount</span>
          </h3>
        </div>
        <ProvenanceBadge provenance={metric.provenance} size="md" />
      </div>

      {/* Summary row */}
      <div className="grid grid-cols-4 divide-x divide-hairline border-b border-hairline">
        <div className="px-5 py-4">
          <div className="kicker mb-1">Latest</div>
          <div className="flex items-baseline gap-1.5">
            <span className="hero-num text-2xl text-ink">{latest?.value ?? '—'}</span>
            <span className="text-[11px] text-muted-soft">{latest?.term}</span>
          </div>
        </div>
        <div className="px-5 py-4">
          <div className="kicker mb-1">6-term Δ</div>
          <div
            className={clsx(
              'flex items-center gap-1.5 text-2xl font-bold tabular-nums tracking-tight-dash leading-none',
              positive ? 'text-emerald-700' : 'text-astate-red'
            )}
          >
            {positive ? (
              <TrendingUp className="h-4 w-4" strokeWidth={2.4} />
            ) : (
              <TrendingDown className="h-4 w-4" strokeWidth={2.4} />
            )}
            {positive ? '+' : ''}
            {pct.toFixed(1)}%
          </div>
        </div>
        <div className="px-5 py-4">
          <div className="kicker mb-1">Peak</div>
          <div className="hero-num text-2xl text-ink">{max}</div>
        </div>
        <div className="px-5 py-4">
          <div className="kicker mb-1">Trough</div>
          <div className="hero-num text-2xl text-ink">{min === Infinity ? '—' : min}</div>
        </div>
      </div>

      <div className="h-64 pl-2 pr-4 pt-5 pb-2 bg-gradient-to-b from-white to-surface-sunken/40">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 8, right: 12, bottom: 4, left: -6 }}>
            <defs>
              <linearGradient id="red-fade" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#e11d3c" stopOpacity={0.28} />
                <stop offset="100%" stopColor="#e11d3c" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="red-line" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#a30724" />
                <stop offset="100%" stopColor="#ff3054" />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="#e4e7ee" strokeDasharray="0" vertical={false} />
            <XAxis
              dataKey="term"
              tick={{ fontSize: 11, fontFamily: 'JetBrains Mono', fill: '#64748b' }}
              axisLine={false}
              tickLine={false}
              dy={8}
            />
            <YAxis
              tick={{ fontSize: 11, fontFamily: 'JetBrains Mono', fill: '#94a3b8' }}
              axisLine={false}
              tickLine={false}
              width={36}
            />
            <Tooltip
              cursor={{ stroke: '#e11d3c', strokeWidth: 1, strokeDasharray: '3 3' }}
              contentStyle={{
                background: '#0b0f19',
                border: '1px solid #1a2030',
                borderRadius: 8,
                fontFamily: 'Hanken Grotesk',
                fontSize: 12,
                color: '#fff',
                padding: '8px 12px',
                boxShadow: '0 12px 32px -8px rgba(11,15,25,0.4)',
              }}
              labelStyle={{ color: '#cbd5e1', fontWeight: 500, fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.1em' }}
              itemStyle={{ color: '#fff', fontWeight: 600 }}
            />
            <Area
              type="monotone"
              dataKey="value"
              stroke="url(#red-line)"
              strokeWidth={2.5}
              fill="url(#red-fade)"
              dot={{ fill: '#fff', stroke: '#e11d3c', strokeWidth: 2, r: 3 }}
              activeDot={{ r: 6, fill: '#e11d3c', stroke: '#fff', strokeWidth: 2 }}
            />
            {latest && (
              <ReferenceDot
                x={latest.term}
                y={latest.value}
                r={5}
                fill="#e11d3c"
                stroke="#fff"
                strokeWidth={2}
              />
            )}
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
