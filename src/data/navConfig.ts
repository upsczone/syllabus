export interface NavSubSubItem {
  label: string;
  labelHi: string;
  path: string;
  subtitle?: string;
}

export interface NavSubItem {
  id: string;
  label: string;
  fullName: string;
  children: NavSubSubItem[];
}

export interface NavMainGroup {
  id: 'upsc' | 'state-psc' | 'other';
  label: string;
  items: NavSubItem[];
}

export const NAV_GROUPS: NavMainGroup[] = [
  {
    id: 'upsc',
    label: 'UPSC',
    items: [
      {
        id: 'cse',
        label: 'CSE',
        fullName: 'Civil Services Examination (IAS / IPS / IFS)',
        children: [
          { label: 'Prelims', labelHi: 'प्रारंभिक परीक्षा', path: '/upsc/cse/prelims', subtitle: 'GS & CSAT · 400 Marks' },
          { label: 'Mains', labelHi: 'मुख्य परीक्षा', path: '/upsc/cse/mains', subtitle: 'Essay, GS 1–4, Optional · 2025 Total' },
        ],
      },
      {
        id: 'epfo',
        label: 'EPFO',
        fullName: 'Employees’ Provident Fund Organisation',
        children: [
          { label: 'EO / AO', labelHi: 'प्रवर्तन / लेखा अधिकारी', path: '/upsc/epfo/eo-ao', subtitle: 'RT 300 Marks + Interview' },
          { label: 'APFC', labelHi: 'सहायक भविष्य निधि आयुक्त', path: '/upsc/epfo/apfc', subtitle: 'RT 300 Marks + Interview' },
        ],
      },
      {
        id: 'cds',
        label: 'CDS',
        fullName: 'Combined Defence Services (IMA, INA, AFA, OTA)',
        children: [
          { label: 'Written Exam', labelHi: 'लिखित परीक्षा', path: '/upsc/cds/written', subtitle: 'English, GK & Maths' },
          { label: 'SSB Interview', labelHi: 'एसएसबी साक्षात्कार', path: '/upsc/cds/ssb', subtitle: '5-Day Stage I & II Assessment' },
        ],
      },
      {
        id: 'nda',
        label: 'NDA',
        fullName: 'National Defence Academy & Naval Academy',
        children: [
          { label: 'Mathematics', labelHi: 'गणित (Paper 1)', path: '/upsc/nda/mathematics', subtitle: '120 Qs · 300 Marks' },
          { label: 'GAT', labelHi: 'सामान्य योग्यता परीक्षा (Paper 2)', path: '/upsc/nda/gat', subtitle: '150 Qs · 600 Marks + SSB' },
        ],
      },
    ],
  },
  {
    id: 'state-psc',
    label: 'State PSC',
    items: [
      {
        id: 'uppsc',
        label: 'UPPSC',
        fullName: 'Uttar Pradesh PCS (UPPCS)',
        children: [
          { label: 'Prelims', labelHi: 'प्रारंभिक परीक्षा', path: '/state-psc/uppsc/prelims', subtitle: 'GS-1 & CSAT · 400 Marks' },
          { label: 'Mains', labelHi: 'मुख्य परीक्षा', path: '/state-psc/uppsc/mains', subtitle: 'GS 1–6 (UP Special) · 1600 Total' },
        ],
      },
      {
        id: 'ukpsc',
        label: 'UKPSC',
        fullName: 'Uttarakhand Upper PCS',
        children: [
          { label: 'Prelims', labelHi: 'प्रारंभिक परीक्षा', path: '/state-psc/ukpsc/prelims', subtitle: 'GS-1 & CSAT · 300 Marks' },
          { label: 'Mains', labelHi: 'मुख्य परीक्षा', path: '/state-psc/ukpsc/mains', subtitle: 'GS 1–6 (UK Special) · 1650 Total' },
        ],
      },
      {
        id: 'mppsc',
        label: 'MPPSC',
        fullName: 'Madhya Pradesh State Service',
        children: [
          { label: 'Prelims', labelHi: 'प्रारंभिक परीक्षा', path: '/state-psc/mppsc/prelims', subtitle: 'GS & CSAT · 200 Qs' },
          { label: 'Mains', labelHi: 'मुख्य परीक्षा', path: '/state-psc/mppsc/mains', subtitle: '6 Papers · 1685 Total' },
        ],
      },
      {
        id: 'bpsc',
        label: 'BPSC',
        fullName: 'Bihar Combined Competitive Exam (CCE)',
        children: [
          { label: 'Prelims', labelHi: 'प्रारंभिक परीक्षा', path: '/state-psc/bpsc/prelims', subtitle: '150 Marks · 5 Options (A–E)' },
          { label: 'Mains', labelHi: 'मुख्य परीक्षा', path: '/state-psc/bpsc/mains', subtitle: 'GS 1–2 & Essay · 1020 Total' },
        ],
      },
      {
        id: 'ras',
        label: 'RAS',
        fullName: 'Rajasthan Administrative Service (RPSC)',
        children: [
          { label: 'Prelims', labelHi: 'प्रारंभिक परीक्षा', path: '/state-psc/ras/prelims', subtitle: '200 Marks · 150 Qs' },
          { label: 'Mains', labelHi: 'मुख्य परीक्षा', path: '/state-psc/ras/mains', subtitle: '4 Papers · 900 Total' },
        ],
      },
    ],
  },
  {
    id: 'other',
    label: 'SSC & More',
    items: [
      {
        id: 'ssc-cgl',
        label: 'SSC CGL',
        fullName: 'Combined Graduate Level Examination',
        children: [
          { label: 'Tier 1', labelHi: 'टियर-1', path: '/ssc/cgl/tier-1', subtitle: '100 Qs · 200 Marks · 60 min' },
          { label: 'Tier 2', labelHi: 'टियर-2', path: '/ssc/cgl/tier-2', subtitle: 'Maths, Reasoning, Eng, GA, Computer' },
        ],
      },
      {
        id: 'ssc-chsl',
        label: 'SSC CHSL',
        fullName: 'Combined Higher Secondary Level (10+2)',
        children: [
          { label: 'Tier 1', labelHi: 'टियर-1', path: '/ssc/chsl/tier-1', subtitle: '100 Qs · 200 Marks · 60 min' },
          { label: 'Tier 2', labelHi: 'टियर-2', path: '/ssc/chsl/tier-2', subtitle: 'Session I + Computer & Skill Test' },
        ],
      },
      {
        id: 'bank',
        label: 'BANK',
        fullName: 'IBPS / SBI PO & Clerk Examinations',
        children: [
          { label: 'Prelims', labelHi: 'प्रारंभिक परीक्षा', path: '/bank/prelims', subtitle: 'English, Quant & Reasoning · 100 Qs' },
          { label: 'Mains', labelHi: 'मुख्य परीक्षा', path: '/bank/mains', subtitle: 'GA, DI, Reasoning, Eng & Computer' },
        ],
      },
      {
        id: 'up-pet',
        label: 'UP PET',
        fullName: 'UPSSSC Preliminary Eligibility Test',
        children: [
          { label: 'Written Syllabus', labelHi: 'संपूर्ण पाठ्यक्रम', path: '/up/pet/syllabus', subtitle: '100 Qs · 100 Marks · 2 Hours' },
        ],
      },
      {
        id: 'upsi',
        label: 'UPSI',
        fullName: 'UP Police Sub-Inspector (Daroga)',
        children: [
          { label: 'Written Exam', labelHi: 'ऑनलाइन लिखित परीक्षा', path: '/up/upsi/written', subtitle: '160 Qs · 400 Marks · 4 Sections' },
        ],
      },
    ],
  },
];

export const ALL_EXAM_ROUTES: {
  path: string;
  mainGroup: string;
  subGroup: string;
  subSubLabel: string;
}[] = NAV_GROUPS.flatMap((group) =>
  group.items.flatMap((sub) =>
    sub.children.map((child) => ({
      path: child.path,
      mainGroup: group.label,
      subGroup: sub.label,
      subSubLabel: child.label,
    }))
  )
);
