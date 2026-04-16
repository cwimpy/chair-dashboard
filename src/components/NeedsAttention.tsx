import type { SectionMetric, FacultyLoadMetric } from '@/types/metrics';
import { AlertTriangle, TrendingUp, TrendingDown, Users, ChevronRight, CircleCheck } from 'lucide-react';
import clsx from 'clsx';

interface Props {
  sections: SectionMetric[];
  faculty: FacultyLoadMetric[];
  underFillThreshold?: number;
  overFillThreshold?: number;
  overloadRatio?: number;
  underloadRatio?: number;
}

type Item = {
  kind: 'under' | 'over' | 'overload' | 'underload';
  label: string;
  detail: string;
  emphasis: string;
  meta: string;
};

const kindCfg: Record<
  Item['kind'],
  { Icon: typeof AlertTriangle; label: string; border: string; tone: string; chip: string; iconTone: string }
> = {
  under: {
    Icon: AlertTriangle,
    label: 'Under-enrolled',
    border: 'border-l-astate-red',
    tone: 'text-astate-red',
    chip: 'chip chip-red',
    iconTone: 'text-astate-red',
  },
  over: {
    Icon: Users,
    label: 'At capacity',
    border: 'border-l-amber-500',
    tone: 'text-amber-700',
    chip: 'chip chip-amber',
    iconTone: 'text-amber-600',
  },
  overload: {
    Icon: TrendingUp,
    label: 'Overloaded',
    border: 'border-l-astate-red',
    tone: 'text-astate-red',
    chip: 'chip chip-red',
    iconTone: 'text-astate-red',
  },
  underload: {
    Icon: TrendingDown,
    label: 'Under target',
    border: 'border-l-slate-400',
    tone: 'text-slate-600',
    chip: 'chip chip-slate',
    iconTone: 'text-slate-500',
  },
};

export function NeedsAttention({
  sections,
  faculty,
  underFillThreshold = 0.6,
  overFillThreshold = 1.0,
  overloadRatio = 1.05,
  underloadRatio = 0.85,
}: Props) {
  const items: Item[] = [];

  for (const s of sections) {
    if (s.fillRate < underFillThreshold) {
      items.push({
        kind: 'under',
        label: `${s.courseCode} — ${s.title}`,
        detail: `${s.instructor}`,
        emphasis: `${Math.round(s.fillRate * 100)}%`,
        meta: `${s.enrolled}/${s.capacity} seats`,
      });
    } else if (s.fillRate >= overFillThreshold) {
      items.push({
        kind: 'over',
        label: `${s.courseCode} — ${s.title}`,
        detail: `${s.instructor}`,
        emphasis: `${Math.round(s.fillRate * 100)}%`,
        meta: `${s.enrolled}/${s.capacity} seats`,
      });
    }
  }

  for (const f of faculty) {
    const ratio = f.scheduledCredits / f.targetCredits;
    if (ratio > overloadRatio) {
      items.push({
        kind: 'overload',
        label: f.name,
        detail: `${f.rank} · ${f.sections} sections`,
        emphasis: `${f.scheduledCredits}/${f.targetCredits}`,
        meta: 'credits',
      });
    } else if (ratio < underloadRatio) {
      items.push({
        kind: 'underload',
        label: f.name,
        detail: `${f.rank} · ${f.sections} sections`,
        emphasis: `${f.scheduledCredits}/${f.targetCredits}`,
        meta: 'credits',
      });
    }
  }

  const empty = items.length === 0;
  const criticalCount = items.filter((i) => i.kind === 'under' || i.kind === 'overload').length;

  return (
    <section className="card-hero">
      {/* Header */}
      <div className="px-6 pt-5 pb-4 border-b border-hairline flex items-center justify-between bg-gradient-to-br from-white to-surface-sunken/50">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-lg bg-red-sheen flex items-center justify-center shadow-red-glow">
            <AlertTriangle className="h-4 w-4 text-white" strokeWidth={2.2} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-display text-[24px] text-ink tracking-tight-dash leading-tight">
                Needs <span className="display-italic">attention</span>
              </h2>
              {criticalCount > 0 && (
                <span className="chip chip-red">
                  <span className="status-dot bg-astate-red" />
                  {criticalCount} critical
                </span>
              )}
            </div>
            <p className="text-xs text-muted mt-1">
              Sections and faculty outside normal thresholds for the current term
            </p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-3xl font-bold text-ink tabular-nums tracking-tightest leading-none">
            {items.length}
          </div>
          <div className="kicker mt-1">items</div>
        </div>
      </div>

      {empty ? (
        <div className="px-6 py-12 flex flex-col items-center text-center">
          <div className="h-12 w-12 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center mb-4">
            <CircleCheck className="h-6 w-6 text-emerald-600" strokeWidth={1.8} />
          </div>
          <h3 className="text-base font-semibold text-ink">All clear</h3>
          <p className="text-sm text-muted mt-1 max-w-sm">
            Nothing flagged. Enrollment and faculty load are within normal ranges.
          </p>
        </div>
      ) : (
        <ul className="divide-y divide-hairline">
          {items.map((item, i) => {
            const c = kindCfg[item.kind];
            const Icon = c.Icon;
            return (
              <li
                key={i}
                className={clsx(
                  'group flex items-center gap-4 px-6 py-4 border-l-[3px] cursor-pointer hover:bg-surface-sunken/60 transition-colors',
                  c.border
                )}
              >
                <div className={clsx('shrink-0 h-8 w-8 rounded-md bg-surface-sunken flex items-center justify-center', c.iconTone)}>
                  <Icon className="h-4 w-4" strokeWidth={2} />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-sm font-semibold text-ink truncate">{item.label}</span>
                    <span className={c.chip}>{c.label}</span>
                  </div>
                  <div className="text-xs text-muted mt-0.5">{item.detail}</div>
                </div>

                <div className="text-right shrink-0">
                  <div className={clsx('text-xl font-bold tabular-nums leading-none', c.tone)}>
                    {item.emphasis}
                  </div>
                  <div className="text-[11px] text-muted-soft mt-1">{item.meta}</div>
                </div>

                <ChevronRight className="h-4 w-4 text-muted-faint group-hover:text-ink transition-colors shrink-0" strokeWidth={1.8} />
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
