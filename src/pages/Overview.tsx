import { useState } from 'react';
import { StatCard } from '@/components/StatCard';
import { EnrollmentTrend } from '@/components/EnrollmentTrend';
import { SectionTable } from '@/components/SectionTable';
import { FacultyLoad } from '@/components/FacultyLoad';
import { NeedsAttention } from '@/components/NeedsAttention';
import { MajorsBreakdown } from '@/components/MajorsBreakdown';
import { ResearchProductivity } from '@/components/ResearchProductivity';
import { ManualEntryDrawer } from '@/components/ManualEntryDrawer';
import { demoSummary, demoSections, demoFaculty } from '@/lib/demo-data';
import { Plus, Upload, Sparkles } from 'lucide-react';

export function Overview() {
  const [entryOpen, setEntryOpen] = useState(false);
  const summary = demoSummary.GLP;

  return (
    <div className="max-w-7xl mx-auto px-8 py-10 relative">
      {/* Deck header */}
      <div className="anim-rise mb-10 flex items-end justify-between gap-6">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <span className="accent-bar" />
            <span className="kicker">The Department · Spring 2026</span>
            <span className="chip chip-emerald">
              <Sparkles className="h-3 w-3" strokeWidth={2.2} />
              On track
            </span>
          </div>
          <h2 className="headline text-[52px] text-ink">
            {summary.unitName.split('&')[0].trim()}
            {summary.unitName.includes('&') && (
              <>
                <span className="display-italic font-normal text-muted"> &amp; </span>
                <span className="display-italic font-normal">
                  {summary.unitName.split('&')[1].trim()}
                </span>
              </>
            )}
          </h2>
          <p className="mt-3 text-[15px] text-muted max-w-2xl leading-relaxed">
            Real-time operations summary — enrollment, fill, faculty load, and
            program mix as of this morning.
          </p>
        </div>
        <div className="flex gap-2 shrink-0 pb-1">
          <button
            onClick={() => setEntryOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-ink text-white text-[13px] font-medium hover:bg-ink-graphite transition-all shadow-card hover:shadow-card-lg"
          >
            <Plus className="h-4 w-4" strokeWidth={2.2} />
            Add data point
          </button>
          <button className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white border border-hairline text-ink text-[13px] font-medium hover:border-ink/30 hover:bg-surface-sunken transition-colors">
            <Upload className="h-4 w-4" strokeWidth={2.2} />
            Upload CSV
          </button>
        </div>
      </div>

      <Section kicker="Summary" title="The key" italic="figures" delay="d-1">
        <div className="grid grid-cols-4 gap-4">
          <StatCard
            label="Total enrollment"
            metric={summary.enrollmentTotal}
            delta={{ value: 1.9, label: 'vs F25' }}
            note="Term to date"
            accent
          />
          <StatCard
            label="Student credit hours"
            metric={summary.studentCreditHours}
            delta={{ value: 2.4, label: 'vs F25' }}
            note="Scheduled"
          />
          <StatCard
            label="Avg. fill rate"
            metric={summary.averageFillRate}
            format="percent"
            delta={{ value: -1.2, label: 'vs F25' }}
            note="All sections"
          />
          <StatCard
            label="Faculty headcount"
            metric={summary.facultyHeadcount}
            note="Ranked + NTT"
          />
        </div>

        <div className="grid grid-cols-4 gap-4 mt-4">
          <StatCard
            label="Graduation rate"
            metric={summary.graduationRate}
            format="percent"
            delta={{ value: 2.3, label: 'vs prior cohort' }}
            note="6-year, majors"
          />
          <StatCard
            label="Retention rate"
            metric={summary.retentionRate}
            format="percent"
            delta={{ value: 1.1, label: 'vs F24 → F25' }}
            note="Freshman → sophomore"
          />
          <StatCard
            label="Students per faculty"
            metric={summary.facultyStudentRatio}
            format="ratio"
            note="FTE-weighted"
          />
          <StatCard
            label="DFW rate"
            metric={summary.dfwRate}
            format="percent"
            delta={{ value: -0.8, label: 'vs F25' }}
            note="All dept courses"
          />
        </div>
      </Section>

      <Section kicker="Briefing" title="What needs your" italic="attention" delay="d-2">
        <NeedsAttention sections={demoSections} faculty={demoFaculty} />
      </Section>

      <Section kicker="Trends" title="Enrollment and" italic="workload" delay="d-3">
        <div className="grid grid-cols-3 gap-4">
          <div className="col-span-2">
            <EnrollmentTrend metric={summary.enrollmentTrend} />
          </div>
          <FacultyLoad faculty={demoFaculty} />
        </div>
      </Section>

      <Section kicker="Ledger" title="Sections and" italic="program mix" delay="d-4">
        <div className="grid grid-cols-3 gap-4">
          <div className="col-span-2">
            <SectionTable sections={demoSections} />
          </div>
          <MajorsBreakdown metric={summary.declaredMajors} />
        </div>
      </Section>

      <Section kicker="Research" title="Publications, grants," italic="& funding" delay="d-5">
        <ResearchProductivity metric={summary.research} />
      </Section>

      <ManualEntryDrawer
        open={entryOpen}
        onClose={() => setEntryOpen(false)}
        onSave={async (entry) => {
          console.log('Saving manual entry:', entry);
        }}
      />
    </div>
  );
}

function Section({
  kicker,
  title,
  italic,
  children,
  delay = '',
}: {
  kicker: string;
  title: string;
  italic?: string;
  children: React.ReactNode;
  delay?: string;
}) {
  return (
    <section className={`anim-rise ${delay} mb-10`}>
      <div className="flex items-end justify-between mb-5">
        <div className="flex items-center gap-4">
          <span className="accent-bar" />
          <div>
            <div className="kicker mb-0.5">{kicker}</div>
            <h3 className="font-display text-[28px] text-ink leading-tight tracking-tight-dash">
              {title}
              {italic && (
                <>
                  {' '}
                  <span className="display-italic">{italic}</span>
                </>
              )}
            </h3>
          </div>
        </div>
      </div>
      {children}
    </section>
  );
}
