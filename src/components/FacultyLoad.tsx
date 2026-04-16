import type { FacultyLoadMetric } from '@/types/metrics';
import clsx from 'clsx';

interface Props {
  faculty: FacultyLoadMetric[];
}

export function FacultyLoad({ faculty }: Props) {
  return (
    <section className="card p-0 h-full flex flex-col overflow-hidden">
      <div className="px-6 pt-5 pb-4 border-b border-hairline">
        <div className="kicker mb-1">Faculty load</div>
        <h3 className="font-display text-[24px] text-ink tracking-tight-dash leading-tight">
          Scheduled <span className="display-italic">vs.</span> target
        </h3>
      </div>

      <ul className="divide-y divide-hairline flex-1">
        {faculty.map((f) => {
          const ratio = f.scheduledCredits / f.targetCredits;
          const overloaded = ratio > 1.05;
          const underloaded = ratio < 0.9;
          const status = overloaded ? 'over' : underloaded ? 'under' : 'ok';
          const pct = Math.min(130, ratio * 100);

          return (
            <li key={f.facultyId} className="px-5 py-3.5 hover:bg-surface-sunken/50 transition-colors">
              <div className="flex items-baseline justify-between mb-2">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-ink truncate">
                      {f.name}
                    </span>
                    {status === 'over' && <span className="chip chip-red">over</span>}
                    {status === 'under' && <span className="chip chip-slate">under</span>}
                  </div>
                  <div className="text-[11px] text-muted mt-0.5">
                    {f.rank} · {f.sections} sec
                  </div>
                </div>
                <div className="shrink-0 text-right font-mono tabular-nums">
                  <span className="text-base font-bold text-ink">{f.scheduledCredits}</span>
                  <span className="text-muted-soft"> / {f.targetCredits}</span>
                </div>
              </div>

              <div className="relative h-1.5 bg-surface-sunken rounded-full overflow-visible">
                {/* Target reference line at 100% */}
                <div
                  className="absolute top-[-3px] bottom-[-3px] w-px bg-slate-400"
                  style={{ left: '76.9%' }}
                />
                <div
                  className={clsx(
                    'h-full rounded-full bar-fill',
                    overloaded ? 'bar-fill-red' : underloaded ? 'bar-fill-amber' : 'bar-fill-ink'
                  )}
                  style={{ width: `${(pct / 130) * 100}%` }}
                />
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
