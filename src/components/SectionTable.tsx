import type { SectionMetric } from '@/types/metrics';
import clsx from 'clsx';

interface Props {
  sections: SectionMetric[];
}

function fillVariant(rate: number) {
  if (rate < 0.6) return { fill: 'bar-fill-red', text: 'text-astate-red' };
  if (rate < 0.75) return { fill: 'bar-fill-amber', text: 'text-amber-700' };
  return { fill: 'bar-fill-emerald', text: 'text-emerald-700' };
}

export function SectionTable({ sections }: Props) {
  const sorted = [...sections].sort((a, b) => a.fillRate - b.fillRate);

  return (
    <section className="card p-0 overflow-hidden">
      <div className="px-6 pt-5 pb-4 border-b border-hairline flex items-start justify-between">
        <div>
          <div className="kicker mb-1">Section ledger</div>
          <h3 className="font-display text-[24px] text-ink tracking-tight-dash leading-tight">
            By course, <span className="display-italic">by fill</span>
          </h3>
          <p className="text-xs text-muted mt-1">
            Lowest fill first — sections needing a decision appear at the top
          </p>
        </div>
        <span className="chip chip-slate">{sections.length} sections</span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-surface-sunken/50 border-b border-hairline">
              <th className="px-6 py-3 text-left kicker font-medium">Course</th>
              <th className="px-3 py-3 text-left kicker font-medium">Title</th>
              <th className="px-3 py-3 text-left kicker font-medium">Instructor</th>
              <th className="px-3 py-3 text-right kicker font-medium">Enr / Cap</th>
              <th className="px-6 py-3 text-left kicker font-medium w-56">Fill</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((s, i) => {
              const v = fillVariant(s.fillRate);
              const critical = s.fillRate < 0.6;
              return (
                <tr
                  key={s.sectionId}
                  className={clsx(
                    'border-b border-hairline last:border-b-0 hover:bg-surface-sunken/50 transition-colors',
                    critical && i === 0 && 'bg-astate-red/[0.025]'
                  )}
                >
                  <td className="px-6 py-3 font-mono text-[13px] font-semibold tabular-nums text-ink">
                    {s.courseCode}
                  </td>
                  <td className="px-3 py-3 text-sm text-ink">{s.title}</td>
                  <td className="px-3 py-3 text-[13px] text-muted">{s.instructor}</td>
                  <td className="px-3 py-3 font-mono text-sm tabular-nums text-right text-ink">
                    {s.enrolled}
                    <span className="text-muted-soft"> / {s.capacity}</span>
                  </td>
                  <td className="px-6 py-3">
                    <div className="flex items-center gap-3">
                      <div className="flex-1 bar-track" style={{ height: 5 }}>
                        <div
                          className={clsx('bar-fill', v.fill)}
                          style={{ width: `${Math.min(100, s.fillRate * 100)}%` }}
                        />
                      </div>
                      <span className={clsx('w-11 text-right text-sm font-bold tabular-nums leading-none', v.text)}>
                        {Math.round(s.fillRate * 100)}
                        <span className="text-muted-soft text-xs font-normal">%</span>
                      </span>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
