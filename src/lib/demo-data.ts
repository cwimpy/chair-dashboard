// Demo fixtures used when no Supabase / Ellucian credentials are present.
// Replace by configuring .env.local with real backends.

import type { UnitSummary, SectionMetric, FacultyLoadMetric } from '@/types/metrics';
// MajorsBreakdown is inferred through UnitSummary.declaredMajors

const provManual = (enteredBy: string) => ({
  kind: 'manual' as const,
  label: 'Manual entry',
  fetchedAt: '2026-04-10T14:32:00Z',
  enteredBy,
});

const provCsv = () => ({
  kind: 'csv' as const,
  label: 'IR Export 2026-03-12',
  fetchedAt: '2026-03-12T09:00:00Z',
  sourceFile: 'glp_spring2026_export.csv',
  enteredBy: 'ir-system',
});

export const demoUnits = [
  { id: 'GLP', name: 'Government, Law & Policy', college: 'College of Liberal Arts & Communication' },
  { id: 'HIST', name: 'History', college: 'College of Liberal Arts & Communication' },
  { id: 'ENG', name: 'English & Philosophy', college: 'College of Liberal Arts & Communication' },
  { id: 'CHEM', name: 'Chemistry & Physics', college: 'College of Sciences & Mathematics' },
];

export const demoSummary: Record<string, UnitSummary> = {
  GLP: {
    unitId: 'GLP',
    unitName: 'Government, Law & Policy',
    enrollmentTotal: { value: 487, provenance: provCsv() },
    studentCreditHours: { value: 1461, provenance: provCsv() },
    averageFillRate: { value: 0.82, provenance: provCsv() },
    facultyHeadcount: { value: 12, provenance: provManual('cwimpy@astate.edu') },
    graduationRate: { value: 0.62, provenance: provCsv() },
    retentionRate: { value: 0.78, provenance: provCsv() },
    dfwRate: { value: 0.14, provenance: provCsv() },
    facultyStudentRatio: { value: 18.2, provenance: provCsv() },
    research: {
      provenance: provManual('cwimpy@astate.edu'),
      value: {
        publicationsThisAY: 17,
        publicationsPriorAY: 11,
        activeGrants: 4,
        externalFundingUSD: 287_450,
        externalFundingPriorAYUSD: 142_000,
        proposalsSubmitted: 9,
        proposalsFunded: 4,
        topProducers: [
          { facultyId: 'F001', name: 'Wimpy, Cameron', publications: 4, externalFundingUSD: 125_000 },
          { facultyId: 'F002', name: 'Brown, Eleanor', publications: 5, externalFundingUSD: 82_450 },
          { facultyId: 'F003', name: 'Adams, Marcus', publications: 3, externalFundingUSD: 60_000 },
          { facultyId: 'F004', name: 'Davis, Patricia', publications: 3, externalFundingUSD: 20_000 },
          { facultyId: 'F005', name: 'Chen, Wei', publications: 2, externalFundingUSD: 0 },
        ],
      },
    },
    declaredMajors: {
      provenance: provCsv(),
      value: [
        { program: 'Political Science BA', count: 138 },
        { program: 'Criminology BA', count: 204 },
        { program: 'Legal Studies BA', count: 71 },
        { program: 'Public Administration BA', count: 34 },
      ],
    },
    enrollmentTrend: {
      provenance: provCsv(),
      value: [
        { term: 'F23', value: 412 },
        { term: 'S24', value: 398 },
        { term: 'F24', value: 445 },
        { term: 'S25', value: 421 },
        { term: 'F25', value: 478 },
        { term: 'S26', value: 487 },
      ],
    },
  },
};

export const demoSections: SectionMetric[] = [
  { sectionId: 'POSC-2103-001', courseCode: 'POSC 2103', title: 'American National Government', instructor: 'Dr. Wimpy', capacity: 35, enrolled: 33, fillRate: 0.94, term: 'S26' },
  { sectionId: 'POSC-2103-002', courseCode: 'POSC 2103', title: 'American National Government', instructor: 'Dr. Brown', capacity: 35, enrolled: 28, fillRate: 0.80, term: 'S26' },
  { sectionId: 'POSC-3013-001', courseCode: 'POSC 3013', title: 'Political Theory', instructor: 'Dr. Adams', capacity: 30, enrolled: 19, fillRate: 0.63, term: 'S26' },
  { sectionId: 'POSC-4053-001', courseCode: 'POSC 4053', title: 'Public Policy', instructor: 'Dr. Wimpy', capacity: 25, enrolled: 24, fillRate: 0.96, term: 'S26' },
  { sectionId: 'CRIM-2003-001', courseCode: 'CRIM 2003', title: 'Intro to Criminology', instructor: 'Dr. Davis', capacity: 40, enrolled: 38, fillRate: 0.95, term: 'S26' },
  { sectionId: 'CRIM-3013-001', courseCode: 'CRIM 3013', title: 'Criminal Procedure', instructor: 'Dr. Davis', capacity: 30, enrolled: 22, fillRate: 0.73, term: 'S26' },
  { sectionId: 'LEGL-3003-001', courseCode: 'LEGL 3003', title: 'Constitutional Law', instructor: 'Dr. Adams', capacity: 30, enrolled: 27, fillRate: 0.90, term: 'S26' },
];

export const demoFaculty: FacultyLoadMetric[] = [
  { facultyId: 'F001', name: 'Wimpy, Cameron', rank: 'Associate Professor / Chair', scheduledCredits: 6, targetCredits: 6, sections: 2 },
  { facultyId: 'F002', name: 'Brown, Eleanor', rank: 'Professor', scheduledCredits: 12, targetCredits: 12, sections: 4 },
  { facultyId: 'F003', name: 'Adams, Marcus', rank: 'Associate Professor', scheduledCredits: 12, targetCredits: 12, sections: 4 },
  { facultyId: 'F004', name: 'Davis, Patricia', rank: 'Assistant Professor', scheduledCredits: 9, targetCredits: 9, sections: 3 },
  { facultyId: 'F005', name: 'Chen, Wei', rank: 'Lecturer', scheduledCredits: 15, targetCredits: 15, sections: 5 },
];
