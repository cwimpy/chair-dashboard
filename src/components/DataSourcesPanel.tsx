import { useEffect, useState } from 'react';
import { dataSource } from '@/lib/data-sources';
import type { DataSource, DataSourceStatus } from '@/lib/data-sources/types';
import { CheckCircle2, AlertCircle, Clock } from 'lucide-react';
import clsx from 'clsx';

export function DataSourcesPanel() {
  const [statuses, setStatuses] = useState<{ source: DataSource; status: DataSourceStatus }[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    dataSource
      .allStatuses()
      .then((s) => {
        setStatuses(s);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="card p-6">
        <div className="h-4 w-40 bg-surface-sunken animate-pulse rounded" />
      </div>
    );
  }

  return (
    <div className="card p-0 overflow-hidden">
      <div className="px-6 pt-5 pb-4 border-b border-hairline">
        <div className="kicker mb-1">Sources</div>
        <h3 className="font-display text-[24px] text-ink tracking-tight-dash leading-tight">
          Where the numbers <span className="display-italic">come from</span>
        </h3>
      </div>

      <ul className="divide-y divide-hairline">
        {statuses.map(({ source, status }) => {
          const Icon = status.available
            ? CheckCircle2
            : source.kind === 'ellucian'
            ? Clock
            : AlertCircle;
          const iconTone = status.available
            ? 'text-emerald-600'
            : source.kind === 'ellucian'
            ? 'text-amber-600'
            : 'text-astate-red';
          const iconBg = status.available
            ? 'bg-emerald-50 border-emerald-200'
            : source.kind === 'ellucian'
            ? 'bg-amber-50 border-amber-200'
            : 'bg-astate-red/[0.06] border-astate-red/20';
          const chip =
            source.kind === 'ellucian'
              ? 'chip chip-emerald'
              : source.kind === 'csv'
              ? 'chip chip-slate'
              : 'chip chip-amber';

          return (
            <li key={source.name} className="px-6 py-4 flex items-start gap-4">
              <div className={clsx('shrink-0 h-9 w-9 rounded-lg border flex items-center justify-center', iconBg)}>
                <Icon className={clsx('h-4 w-4', iconTone)} strokeWidth={2} />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-ink">{source.name}</span>
                  <span className={chip}>{source.kind}</span>
                </div>
                <p className="text-xs text-muted mt-1">{status.message}</p>
              </div>
            </li>
          );
        })}
      </ul>

      <div className="px-6 py-4 bg-surface-sunken/50 border-t border-hairline">
        <p className="text-xs text-muted leading-relaxed">
          Every metric is tagged with the source that produced it. Hover any
          provenance chip to see who entered the data and when.
        </p>
      </div>
    </div>
  );
}
