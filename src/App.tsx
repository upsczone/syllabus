import { useEffect, useState } from 'react';
import {
  LanguageMode,
  OFFICIAL_PDF_URL,
  SITE_URL,
  UPSCZONE_URL,
  ZONE_RESOURCES,
} from './data/syllabusData';
import { NAV_GROUPS, NavMainGroup, NavSubItem } from './data/navConfig';
import { ALL_EXAM_PAGES } from './data/allExamsData';
import { Navbar } from './components/Navbar';
import { PrelimsPage } from './components/PrelimsPage';
import { MainsPage } from './components/MainsPage';
import { GenericExamPage } from './components/GenericExamPage';
import { AboutUsPage } from './components/AboutUsPage';

const LOGO_URL = '/assets/aistudio/Picsart_26-12-04_19-46-04-285_0acdcea3.jpg';

const EXAM_TYPE_PATHS: Record<string, 'upsc' | 'state-psc' | 'other'> = {
  '/upsc': 'upsc',
  '/state-psc': 'state-psc',
  '/ssc-bank-up': 'other',
};

const EXAM_NAME_PATHS: Record<string, { groupId: 'upsc' | 'state-psc' | 'other'; subId: string }> = {
  '/upsc/cse': { groupId: 'upsc', subId: 'cse' },
  '/upsc/epfo': { groupId: 'upsc', subId: 'epfo' },
  '/upsc/cds': { groupId: 'upsc', subId: 'cds' },
  '/upsc/nda': { groupId: 'upsc', subId: 'nda' },
  '/state-psc/uppsc': { groupId: 'state-psc', subId: 'uppsc' },
  '/state-psc/ukpsc': { groupId: 'state-psc', subId: 'ukpsc' },
  '/state-psc/mppsc': { groupId: 'state-psc', subId: 'mppsc' },
  '/state-psc/bpsc': { groupId: 'state-psc', subId: 'bpsc' },
  '/state-psc/ras': { groupId: 'state-psc', subId: 'ras' },
  '/ssc/cgl': { groupId: 'other', subId: 'ssc-cgl' },
  '/ssc/chsl': { groupId: 'other', subId: 'ssc-chsl' },
  '/bank': { groupId: 'other', subId: 'bank' },
  '/up/pet': { groupId: 'other', subId: 'up-pet' },
  '/up/upsi': { groupId: 'other', subId: 'upsi' },
};

const HOME_SEO = {
  title: 'Syllabus by UPSC ZONE AI – UPSC, State PSC, SSC & Bank',
  description:
    'Complete bilingual (Hindi & English) syllabus for UPSC CSE, EPFO, CDS, NDA, UPPSC, UKPSC, MPPSC, BPSC, RAS, SSC CGL, CHSL, Bank, UP PET, and UPSI.',
};

const RESOURCES_SEO = {
  title: 'Preparation Resources – Test series, Courses & Notes | UPSC ZONE AI',
  description:
    'Access Test series, Courses, NCERT Notes, AI answer Check, and AI Mentor for UPSC, State PSC, SSC, Bank, and UP exams by UPSC ZONE AI.',
};

const ABOUT_SEO = {
  title: "India's No. 1 AI Personal Mentor Platform | UPSC ZONE AI",
  description:
    'Discover UPSC ZONE AI — India’s No. 1 AI Personal Mentor Platform offering Test series, GS & NCERT courses, E-Books, AI Planner, and AI Chat Analysis.',
};

const CSE_PRELIMS_SEO = {
  title: 'UPSC CSE Prelims Syllabus (GS & CSAT) | UPSC ZONE AI',
  description:
    'Complete UPSC Civil Services Prelims syllabus for Paper 1 (GS, 200 marks) and Paper 2 (CSAT, 33% qualifying) in Hindi and English with 1/3 negative marking rules.',
};

const CSE_MAINS_SEO = {
  title: 'UPSC CSE Mains Syllabus (Essay, GS 1–4, Optional) | UPSC ZONE AI',
  description:
    'Official UPSC Mains syllabus in Hindi and English with 2025 marks table, Essay, GS Papers 1–4, Optional Papers 1–2, and Qualifying Language paper pattern.',
};

function normalizePath(raw: string): string {
  const cleaned = raw.replace(/\/+$/, '').toLowerCase();
  return cleaned || '/';
}

function getGroupPath(groupId: 'upsc' | 'state-psc' | 'other'): string {
  if (groupId === 'upsc') return '/upsc';
  if (groupId === 'state-psc') return '/state-psc';
  return '/ssc-bank-up';
}

function getExamHubPath(subId: string): string {
  const entry = Object.entries(EXAM_NAME_PATHS).find(([, val]) => val.subId === subId);
  return entry ? entry[0] : '/';
}

function getSeoForPath(path: string): { title: string; description: string } {
  if (path === '/upsc/cse/prelims' || path === '/prelims') return CSE_PRELIMS_SEO;
  if (path === '/upsc/cse/mains' || path === '/mains') return CSE_MAINS_SEO;
  if (path === '/resources') return RESOURCES_SEO;
  if (path === '/indias-no-1-ai-personal-mentor-platform') return ABOUT_SEO;

  const groupId = EXAM_TYPE_PATHS[path];
  if (groupId) {
    const group = NAV_GROUPS.find((g) => g.id === groupId);
    if (group) {
      return {
        title: `${group.label} Syllabus Directory | Syllabus by UPSC ZONE AI`,
        description: `Browse complete Hindi and English syllabi for all ${group.label} exams: ${group.items
          .map((i) => i.label)
          .join(', ')}.`,
      };
    }
  }

  const examRef = EXAM_NAME_PATHS[path];
  if (examRef) {
    const group = NAV_GROUPS.find((g) => g.id === examRef.groupId);
    const sub = group?.items.find((i) => i.id === examRef.subId);
    if (group && sub) {
      return {
        title: `${sub.label} Syllabus (${sub.fullName}) | UPSC ZONE AI`,
        description: `Official Hindi and English syllabus for ${sub.label} (${sub.fullName}): ${sub.children
          .map((c) => c.label)
          .join(' & ')}.`,
      };
    }
  }

  const examData = ALL_EXAM_PAGES[path];
  if (examData) {
    return { title: examData.seoTitle, description: examData.seoDescription };
  }
  return HOME_SEO;
}

function applySeoMeta(path: string) {
  const seo = getSeoForPath(path);
  document.title = seo.title;

  const setMeta = (selector: string, attr: string, value: string) => {
    const el = document.querySelector(selector);
    if (el) el.setAttribute(attr, value);
  };

  const canonicalUrl = `${SITE_URL}${path === '/' ? '/' : path}`;
  setMeta('meta[name="description"]', 'content', seo.description);
  setMeta('meta[property="og:title"]', 'content', seo.title);
  setMeta('meta[property="og:description"]', 'content', seo.description);
  setMeta('meta[property="og:url"]', 'content', canonicalUrl);
  setMeta('meta[name="twitter:title"]', 'content', seo.title);
  setMeta('meta[name="twitter:description"]', 'content', seo.description);
  setMeta('link[rel="canonical"]', 'href', canonicalUrl);
}

type HomeCategoryFilter = 'all' | 'upsc' | 'state-psc' | 'other';

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    normalizePath(window.location.pathname)
  );
  const [language, setLanguage] = useState<LanguageMode>('bilingual');
  const [homeCategory, setHomeCategory] = useState<HomeCategoryFilter>('all');

  useEffect(() => {
    applySeoMeta(currentPath);
  }, [currentPath]);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (path: string) => {
    const normalized = normalizePath(path);
    if (window.location.pathname !== normalized) {
      window.history.pushState({}, '', normalized);
    }
    setCurrentPath(normalized);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAnchor = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigate(path);
  };

  const isCsePrelims = currentPath === '/upsc/cse/prelims' || currentPath === '/prelims';
  const isCseMains = currentPath === '/upsc/cse/mains' || currentPath === '/mains';
  const isResources = currentPath === '/resources';
  const isAboutUs = currentPath === '/indias-no-1-ai-personal-mentor-platform';
  const genericExam = ALL_EXAM_PAGES[currentPath];
  const activeTypeGroupId = EXAM_TYPE_PATHS[currentPath];
  const activeTypeGroup: NavMainGroup | undefined = activeTypeGroupId
    ? NAV_GROUPS.find((g) => g.id === activeTypeGroupId)
    : undefined;

  const activeExamRef = EXAM_NAME_PATHS[currentPath];
  const activeExamParentGroup: NavMainGroup | undefined = activeExamRef
    ? NAV_GROUPS.find((g) => g.id === activeExamRef.groupId)
    : undefined;
  const activeExamHub: NavSubItem | undefined =
    activeExamParentGroup?.items.find((i) => i.id === activeExamRef?.subId);

  const isHome =
    !isCsePrelims &&
    !isCseMains &&
    !isResources &&
    !isAboutUs &&
    !genericExam &&
    !activeTypeGroup &&
    !activeExamHub;

  const visibleGroups =
    homeCategory === 'all'
      ? NAV_GROUPS
      : NAV_GROUPS.filter((g) => g.id === homeCategory);

  const totalExamCount = NAV_GROUPS.reduce((sum, g) => sum + g.items.length, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#f8fafc] text-slate-900">
      <Navbar currentPath={currentPath} onNavigate={navigate} />

      <main className="flex-1">
        {isHome && (
          <div className="max-w-[1160px] mx-auto px-6 py-12 sm:py-16 space-y-14">
            {/* Hero */}
            <section className="max-w-3xl space-y-4">
              <p className="text-xs font-semibold text-accent-amber">
                Hindi &amp; English · {totalExamCount} Government Exam Syllabi
              </p>
              <h1 className="text-[clamp(2.1rem,4vw,3.35rem)] font-bold leading-[1.12] tracking-tight text-navy-900 text-balance">
                Syllabus by UPSC ZONE AI
              </h1>
              <p className="text-base text-slate-600 leading-relaxed">
                Clean, accurate, paper-wise syllabus directory for UPSC, State PSCs, SSC, Banking,
                and UP examinations in both Hindi and English. Choose any exam below to open its
                complete syllabus page.
              </p>
              <p className="text-sm text-slate-700 leading-relaxed pt-1">
                Prepare with{' '}
                <a
                  href={UPSCZONE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-navy-700 font-semibold underline underline-offset-4 hover:text-navy-900"
                >
                  Test series
                </a>
                ,{' '}
                <a
                  href={UPSCZONE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-navy-700 font-semibold underline underline-offset-4 hover:text-navy-900"
                >
                  Courses
                </a>
                ,{' '}
                <a
                  href={UPSCZONE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-navy-700 font-semibold underline underline-offset-4 hover:text-navy-900"
                >
                  NCERT Notes
                </a>
                ,{' '}
                <a
                  href={UPSCZONE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-navy-700 font-semibold underline underline-offset-4 hover:text-navy-900"
                >
                  AI answer Check
                </a>
                , and{' '}
                <a
                  href={UPSCZONE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-navy-700 font-semibold underline underline-offset-4 hover:text-navy-900"
                >
                  AI Mentor
                </a>
                .
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href="https://upsczone.in/apps"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-navy-700 rounded-lg hover:bg-navy-800 transition-colors"
                >
                  Top No. 1 Education Platform
                </a>
                <a
                  href="/indias-no-1-ai-personal-mentor-platform"
                  onClick={(e) => handleAnchor(e, '/indias-no-1-ai-personal-mentor-platform')}
                  className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-navy-800 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors"
                >
                  About Us
                </a>
              </div>
            </section>

            {/* Category Filter Bar */}
            <section className="space-y-10">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
                <h2 className="text-xl font-bold text-navy-900">All Exam Syllabi</h2>

                <div
                  className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg self-start sm:self-auto"
                  role="tablist"
                  aria-label="Filter exams by category"
                >
                  {(
                    [
                      { id: 'all', label: `All Exams (${totalExamCount})` },
                      { id: 'upsc', label: 'UPSC (4)' },
                      { id: 'state-psc', label: 'State PSC (5)' },
                      { id: 'other', label: 'SSC, Bank & UP (5)' },
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={homeCategory === tab.id}
                      onClick={() => setHomeCategory(tab.id)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        homeCategory === tab.id
                          ? 'bg-white text-slate-900 shadow-sm'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Grouped Exam Cards */}
              {visibleGroups.map((group) => (
                <div key={group.id} className="space-y-5">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="text-lg font-bold text-navy-900">
                      <a
                        href={getGroupPath(group.id)}
                        onClick={(e) => handleAnchor(e, getGroupPath(group.id))}
                        className="hover:underline underline-offset-4"
                      >
                        {group.label}
                      </a>
                    </h3>
                    <span className="text-xs font-mono text-slate-500 tabular-nums">
                      {group.items.length} exams
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {group.items.map((exam) => {
                      const primaryChild = exam.children[0];
                      const examHubPath = getExamHubPath(exam.id);
                      return (
                        <article
                          key={exam.id}
                          className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between hover:border-slate-300 transition-colors"
                        >
                          <div>
                            <p className="text-xs text-slate-500">{group.label}</p>
                            <h4 className="text-xl font-bold text-navy-900 mt-1">
                              <a
                                href={examHubPath}
                                onClick={(e) => handleAnchor(e, examHubPath)}
                                className="hover:underline underline-offset-4"
                              >
                                {exam.label}
                              </a>
                            </h4>
                            <p className="text-sm text-slate-600 mt-0.5 leading-snug">
                              {exam.fullName}
                            </p>

                            <ul className="mt-4 pt-4 border-t border-slate-100 space-y-1.5 text-xs text-slate-600">
                              {exam.children.map((child) => (
                                <li
                                  key={child.path}
                                  className="flex items-baseline justify-between gap-2"
                                >
                                  <a
                                    href={child.path}
                                    onClick={(e) => handleAnchor(e, child.path)}
                                    className="font-medium text-navy-700 hover:underline underline-offset-2"
                                  >
                                    {child.label}
                                  </a>
                                  <span className="text-slate-500 text-right truncate">
                                    {child.subtitle || child.labelHi}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="mt-6 pt-4 border-t border-slate-100">
                            <a
                              href={primaryChild.path}
                              onClick={(e) => handleAnchor(e, primaryChild.path)}
                              className="inline-flex items-center justify-center w-full px-4 py-2.5 text-sm font-semibold text-white bg-navy-700 rounded-lg hover:bg-navy-800 transition-colors"
                            >
                              View Syllabus
                            </a>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </div>
              ))}
            </section>

            {/* Clean Inline Resources Strip */}
            <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
              <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-base font-semibold text-navy-900">
                  Preparation Resources — UPSC ZONE AI
                </h2>
                <a
                  href={OFFICIAL_PDF_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-medium text-navy-700 underline underline-offset-4 hover:text-navy-900"
                >
                  Open Original PDF
                </a>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 divide-y sm:divide-y-0 sm:gap-px bg-slate-100">
                {ZONE_RESOURCES.map((item) => (
                  <div key={item.id} className="bg-white px-6 py-4">
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-semibold text-navy-700 underline underline-offset-4 hover:text-navy-900"
                    >
                      {item.name}
                    </a>
                    <span className="ml-2 text-xs text-slate-500">({item.titleHi})</span>
                    <p className="text-xs text-slate-600 mt-1">{item.descriptionEn}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* Exam Type Hub Pages (/upsc, /state-psc, /ssc-bank-up) */}
        {activeTypeGroup && (
          <div className="max-w-[1160px] mx-auto px-6 py-10 sm:py-12 space-y-8">
            <nav aria-label="Breadcrumb" className="text-xs text-slate-500 flex items-center gap-1.5">
              <a
                href="/"
                onClick={(e) => handleAnchor(e, '/')}
                className="hover:text-navy-900 hover:underline underline-offset-2"
              >
                Home
              </a>
              <span aria-hidden="true">/</span>
              <span className="font-semibold text-navy-900">{activeTypeGroup.label}</span>
            </nav>

            <div className="border-b border-slate-200 pb-6">
              <p className="text-xs font-semibold text-accent-amber">Exam Type Directory</p>
              <h1 className="mt-1.5 text-3xl sm:text-4xl font-bold tracking-tight text-navy-900">
                {activeTypeGroup.label} Syllabus
              </h1>
              <p className="text-sm text-slate-600 mt-2">
                Select an exam below to view its stage-wise Hindi and English syllabus.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {activeTypeGroup.items.map((exam) => {
                const examHubPath = getExamHubPath(exam.id);
                return (
                  <article
                    key={exam.id}
                    className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between"
                  >
                    <div>
                      <h2 className="text-xl font-bold text-navy-900">
                        <a
                          href={examHubPath}
                          onClick={(e) => handleAnchor(e, examHubPath)}
                          className="hover:underline underline-offset-4"
                        >
                          {exam.label}
                        </a>
                      </h2>
                      <p className="text-sm text-slate-600 mt-1">{exam.fullName}</p>
                      <ul className="mt-4 pt-4 border-t border-slate-100 space-y-1.5 text-xs text-slate-600">
                        {exam.children.map((child) => (
                          <li key={child.path} className="flex items-baseline justify-between gap-2">
                            <a
                              href={child.path}
                              onClick={(e) => handleAnchor(e, child.path)}
                              className="font-medium text-navy-700 hover:underline underline-offset-2"
                            >
                              {child.label}
                            </a>
                            <span className="text-slate-500">{child.subtitle || child.labelHi}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="mt-6 pt-4 border-t border-slate-100">
                      <a
                        href={exam.children[0].path}
                        onClick={(e) => handleAnchor(e, exam.children[0].path)}
                        className="inline-flex items-center justify-center w-full px-4 py-2.5 text-sm font-semibold text-white bg-navy-700 rounded-lg hover:bg-navy-800 transition-colors"
                      >
                        View Syllabus
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}

        {/* Exam Name Hub Pages (/upsc/cse, /state-psc/uppsc, etc.) */}
        {activeExamHub && activeExamParentGroup && (
          <div className="max-w-[1040px] mx-auto px-6 py-10 sm:py-12 space-y-8">
            <nav aria-label="Breadcrumb" className="text-xs text-slate-500 flex flex-wrap items-center gap-1.5">
              <a
                href="/"
                onClick={(e) => handleAnchor(e, '/')}
                className="hover:text-navy-900 hover:underline underline-offset-2"
              >
                Home
              </a>
              <span aria-hidden="true">/</span>
              <a
                href={getGroupPath(activeExamParentGroup.id)}
                onClick={(e) => handleAnchor(e, getGroupPath(activeExamParentGroup.id))}
                className="hover:text-navy-900 hover:underline underline-offset-2"
              >
                {activeExamParentGroup.label}
              </a>
              <span aria-hidden="true">/</span>
              <span className="font-semibold text-navy-900">{activeExamHub.label}</span>
            </nav>

            <div className="border-b border-slate-200 pb-6">
              <p className="text-xs font-semibold text-accent-amber">
                {activeExamParentGroup.label} · {activeExamHub.label}
              </p>
              <h1 className="mt-1.5 text-3xl sm:text-4xl font-bold tracking-tight text-navy-900">
                {activeExamHub.label} Syllabus
              </h1>
              <p className="text-base text-slate-600 mt-1">{activeExamHub.fullName}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {activeExamHub.children.map((child) => (
                <div
                  key={child.path}
                  className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between"
                >
                  <div>
                    <h2 className="text-2xl font-bold text-navy-900">{child.label}</h2>
                    <p className="text-sm text-slate-600 mt-0.5">{child.labelHi}</p>
                    {child.subtitle && (
                      <p className="text-xs text-slate-500 mt-3">{child.subtitle}</p>
                    )}
                  </div>
                  <div className="mt-6 pt-4 border-t border-slate-100">
                    <a
                      href={child.path}
                      onClick={(e) => handleAnchor(e, child.path)}
                      className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-navy-700 rounded-lg hover:bg-navy-800 transition-colors"
                    >
                      View {child.label} Syllabus
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {isCsePrelims && (
          <PrelimsPage
            language={language}
            onLanguageChange={setLanguage}
            onNavigate={navigate}
          />
        )}

        {isCseMains && (
          <MainsPage
            language={language}
            onLanguageChange={setLanguage}
            onNavigate={navigate}
          />
        )}

        {genericExam && (
          <GenericExamPage
            exam={genericExam}
            language={language}
            onLanguageChange={setLanguage}
            onNavigate={navigate}
          />
        )}

        {isAboutUs && <AboutUsPage onNavigate={navigate} />}

        {isResources && (
          <div className="max-w-[1040px] mx-auto px-6 py-10 sm:py-12 space-y-8">
            <nav aria-label="Breadcrumb" className="text-xs text-slate-500 flex items-center gap-1.5">
              <a
                href="/"
                onClick={(e) => handleAnchor(e, '/')}
                className="hover:text-navy-900 hover:underline underline-offset-2"
              >
                Home
              </a>
              <span aria-hidden="true">/</span>
              <span className="font-semibold text-navy-900">Resources</span>
            </nav>

            <div className="border-b border-slate-200 pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-accent-amber">UPSC ZONE AI</p>
                <h1 className="mt-1.5 text-3xl sm:text-4xl font-bold tracking-tight text-navy-900">
                  Resources &amp; Preparation Guide
                </h1>
                <p className="text-sm text-slate-600 mt-2">
                  Click any offering below to open it directly on UPSC ZONE AI.
                </p>
              </div>
              <a
                href={OFFICIAL_PDF_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-navy-700 underline underline-offset-4 hover:text-navy-900 whitespace-nowrap"
              >
                Open Original PDF
              </a>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
              {ZONE_RESOURCES.map((item, idx) => (
                <div key={item.id} className="p-6 flex items-start gap-4">
                  <span className="font-mono text-sm font-semibold text-slate-400 tabular-nums pt-0.5 shrink-0">
                    0{idx + 1}.
                  </span>
                  <div>
                    <h2 className="text-lg font-semibold text-navy-900">
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-navy-700 underline underline-offset-4 hover:text-navy-900"
                      >
                        {item.name}
                      </a>
                      <span className="ml-2 text-sm font-normal text-slate-500">
                        ({item.titleHi})
                      </span>
                    </h2>
                    <p className="text-sm text-slate-600 mt-1">{item.descriptionEn}</p>
                    <p className="text-xs text-slate-500 mt-1">{item.descriptionHi}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Clean Footer — text itself is linked, no separate raw URL, no icons */}
      <footer className="bg-white border-t border-slate-200">
        <div className="max-w-[1160px] mx-auto px-6 py-7 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs text-slate-600">
          <div className="flex items-center gap-2.5 flex-wrap">
            <a
              href={UPSCZONE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-semibold text-navy-900 hover:underline underline-offset-4"
            >
              <img
                src={LOGO_URL}
                alt="UPSC ZONE AI Logo"
                referrerPolicy="no-referrer"
                className="h-7 w-auto object-contain mix-blend-multiply shrink-0"
              />
              <span>UPSC ZONE AI</span>
            </a>
            <span className="mx-1 text-slate-300" aria-hidden="true">
              ·
            </span>
            <a
              href="/upsc"
              onClick={(e) => handleAnchor(e, '/upsc')}
              className="hover:text-navy-900 hover:underline underline-offset-4"
            >
              UPSC
            </a>
            <span className="mx-1 text-slate-300" aria-hidden="true">
              ·
            </span>
            <a
              href="/state-psc"
              onClick={(e) => handleAnchor(e, '/state-psc')}
              className="hover:text-navy-900 hover:underline underline-offset-4"
            >
              State PSC
            </a>
            <span className="mx-1 text-slate-300" aria-hidden="true">
              ·
            </span>
            <a
              href={OFFICIAL_PDF_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-navy-900 hover:underline underline-offset-4"
            >
              Open Original PDF
            </a>
            <span className="mx-1 text-slate-300" aria-hidden="true">
              ·
            </span>
            <a
              href="/indias-no-1-ai-personal-mentor-platform"
              onClick={(e) => handleAnchor(e, '/indias-no-1-ai-personal-mentor-platform')}
              className="hover:text-navy-900 hover:underline underline-offset-4"
            >
              About Us
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {ZONE_RESOURCES.map((item) => (
              <a
                key={item.id}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-navy-700 font-medium underline underline-offset-4 hover:text-navy-900 whitespace-nowrap"
              >
                {item.name}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
