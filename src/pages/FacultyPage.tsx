import { FacultyLoad } from '@/components/FacultyLoad';
import { demoFaculty } from '@/lib/demo-data';

export function FacultyPage() {
  return (
    <div className="max-w-7xl mx-auto px-8 py-10">
      <div className="anim-rise mb-8">
        <div className="flex items-center gap-3 mb-4">
          <span className="accent-bar" />
          <span className="kicker">Faculty · Spring 2026</span>
        </div>
        <h2 className="headline text-[52px] text-ink">
          Faculty <span className="display-italic font-normal">load</span>
        </h2>
        <p className="mt-3 text-[15px] text-muted max-w-2xl leading-relaxed">
          Scheduled credit hours against contractual targets. Red bars indicate
          overloads; amber bars flag under-loads that may warrant attention
          before the term begins.
        </p>
      </div>

      <div className="anim-rise d-1">
        <FacultyLoad faculty={demoFaculty} />
      </div>
    </div>
  );
}
