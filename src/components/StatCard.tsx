import type { ReactNode } from 'react';
import type { MetricValue } from '@/types/metrics';
import { ProvenanceBadge } from './ProvenanceBadge';
import { ArrowUpRight, ArrowDownRight, Minus } from 'lucide-react';
import clsx from 'clsx';

interface Props {
  label: string;
  metric: MetricValue<number>;
  format?: 'number' | 'percent' | 'ratio' | 'currency' | 'decimal';
  delta?: { value: number; label: string };
  icon?: ReactNode;
  note?: string;
  accent?: boolean;
}

function formatMetric(value: number, format: Props['format']): string {
  switch (format) {
    case 'percent':
      return `${(value * 100).toFixed(1)}%`;
    case 'ratio':
      return `1:${value.toFixed(1)}`;
    case 'decimal':
      return value.toFixed(1);
    case 'currency':
      if (value >= 1_000_000)
        return `$${(value / 1_000_000).toFixed(2)}M`;
      if (value >= 10_000)
        return `$${(value / 1_000).toFixed(0)}K`;
      if (value >= 1_000)
        return `$${(value / 1_000).toFixed(1)}K`;
      return `$${value.toLocaleString()}`;
    default:
      return value.toLocaleString();
  }
}

export function StatCard({
  label,
  metric,
  format = 'number',
  delta,
  note,
  accent = false,
}: Props) {
  const formatted = formatMetric(metric.value, format);

  const deltaPositive = delta && delta.value > 0;
  const deltaNegative = delta && delta.value < 0;

  return (
    <div
      className={clsx(
        'card card-lift group relative p-5 flex flex-col justify-between overflow-hidden',
        accent && 'ring-1 ring-astate-red/30'
      )}
    >
      {/* Subtle metric wash */}
      <div className="absolute inset-0 bg-metric-fade opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

      {/* Top: label + provenance */}
      <div className="relative flex items-start justify-between mb-5">
        <span className="kicker">{label}</span>
        <ProvenanceBadge provenance={metric.provenance} />
      </div>

      {/* Hero number */}
      <div className="relative flex items-baseline gap-3 leading-none">
        <span className="hero-num text-[44px] text-ink">{formatted}</span>
      </div>

      {/* Footer: delta + note */}
      <div className="relative mt-5 pt-4 border-t border-hairline flex items-center justify-between">
        {delta ? (
          <span
            className={clsx(
              'inline-flex items-center gap-1 text-xs font-semibold tabular-nums',
              deltaPositive && 'text-emerald-700',
              deltaNegative && 'text-astate-red',
              !deltaPositive && !deltaNegative && 'text-muted'
            )}
          >
            {deltaPositive ? (
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.4} />
            ) : deltaNegative ? (
              <ArrowDownRight className="h-3.5 w-3.5" strokeWidth={2.4} />
            ) : (
              <Minus className="h-3.5 w-3.5" strokeWidth={2.4} />
            )}
            {Math.abs(delta.value).toFixed(1)}%
            <span className="text-muted font-normal ml-1">{delta.label}</span>
          </span>
        ) : (
          <span className="text-xs text-muted-soft">—</span>
        )}
        {note && <span className="text-[11px] text-muted-soft">{note}</span>}
      </div>

      {/* Accent underline on hover */}
      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-red-sheen scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />
    </div>
  );
}
