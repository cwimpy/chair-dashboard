import { NavLink, useLocation } from 'react-router-dom';
import clsx from 'clsx';
import { ChevronRight } from 'lucide-react';

const nav = [
  { to: '/', label: 'Overview' },
  { to: '/sections', label: 'Sections' },
  { to: '/faculty', label: 'Faculty' },
  { to: '/data', label: 'Data sources' },
];

export function Header() {
  const location = useLocation();
  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <header className="relative bg-white border-b border-hairline">
      {/* Red hairline at the very top — institutional accent */}
      <div className="h-[3px] bg-red-sheen" />

      {/* Top ribbon — dark, thin, sits on white */}
      <div className="relative bg-ink-graphite text-white border-b border-black/20">
        <div className="max-w-7xl mx-auto px-8 py-2.5 flex items-center justify-between">
          <div className="flex items-center gap-4 text-[11px] font-mono tracking-[0.16em] uppercase text-white/90">
            <span className="flex items-center gap-2.5">
              <span className="status-dot status-dot-live" />
              <span>Live · Spring 2026</span>
            </span>
            <span className="text-white/30">·</span>
            <span>Week 11</span>
            <span className="text-white/30">·</span>
            <span>{today}</span>
          </div>
          <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.16em]">
            <span className="text-white/90">Arkansas State University</span>
            <span className="text-white/30">·</span>
            <span className="inline-flex items-center gap-1.5 text-white font-semibold">
              <span className="h-1.5 w-1.5 rounded-full bg-astate-red-bright shadow-[0_0_8px_rgba(255,68,102,0.9)]" />
              Internal
            </span>
          </div>
        </div>
      </div>

      {/* Masthead — light */}
      <div className="relative bg-gradient-to-br from-white via-white to-surface">
        {/* Subtle red wash in the corner for depth */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 60% 80% at 100% 100%, rgba(211,30,58,0.05), transparent 60%)',
          }}
        />

        <div className="relative max-w-7xl mx-auto px-8 pt-11 pb-9">
          <div className="flex items-end justify-between gap-10">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-3 mb-5">
                <div className="h-10 w-10 rounded-lg bg-red-sheen flex items-center justify-center shadow-red-glow">
                  <span className="text-white font-black text-lg tracking-tighter">A</span>
                </div>
                <span className="kicker kicker-red tracking-[0.22em]">
                  Academic Operations Dashboard
                </span>
              </div>

              <h1 className="headline text-[68px] text-ink">
                Your department,
                <br />
                <span className="display-italic font-normal">at a glance</span>
                <span className="text-astate-red">.</span>
              </h1>

              <p className="mt-5 text-[15px] text-muted max-w-xl leading-relaxed">
                Real-time operations for department chairs and college deans —
                enrollment, fill rates, faculty load, and program mix, all in
                one tab.
              </p>
            </div>

            <div className="shrink-0 w-72 rounded-xl bg-white border border-hairline p-5 shadow-card">
              <div className="kicker mb-2">Signed in</div>
              <div className="text-[20px] font-semibold text-ink leading-[1.1] tracking-tight-dash">
                Dr. Cameron Wimpy
              </div>
              <div className="text-[13px] text-muted mt-1.5">
                Chair · Government, Law &amp; Policy
              </div>
              <div className="mt-4 pt-4 border-t border-hairline flex items-center justify-between">
                <span className="kicker normal-case text-muted">
                  cwimpy@astate.edu
                </span>
                <ChevronRight className="h-3.5 w-3.5 text-muted-soft" strokeWidth={1.8} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Section nav — white with dark text, clear and scannable */}
      <div className="relative bg-white border-t border-hairline">
        <div className="max-w-7xl mx-auto px-8">
          <nav className="flex">
            {nav.map((item) => {
              const active =
                item.to === '/'
                  ? location.pathname === '/'
                  : location.pathname.startsWith(item.to);
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={clsx(
                    'nav-underline relative px-5 py-4 text-[13px] font-medium tracking-tight-dash transition-colors',
                    active ? 'text-ink' : 'text-muted hover:text-ink'
                  )}
                  data-active={active}
                >
                  {item.label}
                </NavLink>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
}
