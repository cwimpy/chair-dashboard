import { SectionTable } from '@/components/SectionTable';
import { demoSections } from '@/lib/demo-data';

export function SectionsPage() {
  return (
    <div className="max-w-7xl mx-auto px-8 py-10">
      <div className="anim-rise mb-8">
        <div className="flex items-center gap-3 mb-4">
          <span className="accent-bar" />
          <span className="kicker">All sections · Spring 2026</span>
        </div>
        <h2 className="headline text-[52px] text-ink">
          Section <span className="display-italic font-normal">detail</span>
        </h2>
        <p className="mt-3 text-[15px] text-muted max-w-2xl leading-relaxed">
          Every section in the department, sorted by fill rate. Use this view
          to identify under-enrolled sections before census date and spot
          scheduling patterns.
        </p>
      </div>

      <div className="anim-rise d-1">
        <SectionTable sections={demoSections} />
      </div>
    </div>
  );
}
