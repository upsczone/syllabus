import { useEffect, useState } from 'react';
import {
  LanguageMode,
  OFFICIAL_PDF_URL,
  UPSCZONE_URL,
  ZONE_RESOURCES,
} from './data/syllabusData';
import { PrelimsPage } from './components/PrelimsPage';
import { MainsPage } from './components/MainsPage';

const LOGO_URL = '/assets/aistudio/Picsart_26-12-04_19-46-04-285_0acdcea3.jpg';

type PageRoute = 'home' | 'prelims' | 'mains' | 'resources';

const ROUTE_PATHS: Record<PageRoute, string> = {
  home: '/',
  prelims: '/prelims',
  mains: '/mains',
  resources: '/resources',
};

const ROUTE_SEO: Record<PageRoute, { title: string; description: string }> = {
  home: {
    title: 'UPSC Syllabus Analysis – Prelims & Mains | UPSC ZONE AI',
    description:
      'Read the complete UPSC Prelims and Mains syllabus in Hindi and English with 2025 marks structure, GS 1–4 topics, CSAT pattern, and exam rules by UPSC ZONE AI.',
  },
  prelims: {
    title: 'UPSC Prelims Syllabus (GS & CSAT) – Hindi & English | UPSC ZONE AI',
    description:
      'Complete UPSC Prelims syllabus for Paper 1 (General Studies, 200 marks) and Paper 2 (CSAT, 33% qualifying) in Hindi and English with 1/3 negative marking rules.',
  },
  mains: {
    title: 'UPSC Mains Syllabus (Essay, GS 1–4, Optional) | UPSC ZONE AI',
    description:
      'Official UPSC Mains syllabus in Hindi and English with 2025 marks table, Essay, GS Papers 1–4, Optional Papers 1–2, and Qualifying Language paper pattern.',
  },
  resources: {
    title: 'UPSC Preparation Resources – Test series, Courses & Notes | UPSC ZONE AI',
    description:
      'Access Test series, Courses, NCERT Notes, AI answer Check, and AI Mentor aligned with the UPSC Prelims and Mains syllabus by UPSC ZONE AI.',
  },
};

function getRouteFromPath(): PageRoute {
  const path = window.location.pathname.replace(/\/+$/, '').toLowerCase() || '/';
  if (path === '/prelims') return 'prelims';
  if (path === '/mains') return 'mains';
  if (path === '/resources') return 'resources';
  return 'home';
}

function updateDocumentMeta(route: PageRoute) {
  const seo = ROUTE_SEO[route];
  document.title = seo.title;

  const setMeta = (selector: string, attr: string, value: string) => {
    const el = document.querySelector(selector);
    if (el) el.setAttribute(attr, value);
  };

  const canonicalUrl = `${window.location.origin}${ROUTE_PATHS[route]}`;
  setMeta('meta[name="description"]', 'content', seo.description);
  setMeta('meta[property="og:title"]', 'content', seo.title);
  setMeta('meta[property="og:description"]', 'content', seo.description);
  setMeta('meta[property="og:url"]', 'content', canonicalUrl);
  setMeta('meta[name="twitter:title"]', 'content', seo.title);
  setMeta('meta[name="twitter:description"]', 'content', seo.description);
  setMeta('link[rel="canonical"]', 'href', canonicalUrl);
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(() => getRouteFromPath());
  const [language, setLanguage] = useState<LanguageMode>('bilingual');

  useEffect(() => {
    updateDocumentMeta(route);
  }, [route]);

  useEffect(() => {
    const onPopState = () => {
      setRoute(getRouteFromPath());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (page: PageRoute) => {
    const targetPath = ROUTE_PATHS[page];
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    setRoute(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, page: PageRoute) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigate(page);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f8fafc] text-slate-900">
      {/* Clean 3-zone Top Bar — clean URLs without # and inline text links only */}
      <header className="sticky top-0 z-30 bg-white border-b border-slate-200">
        <div className="max-w-[1140px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, 'home')}
            className="flex items-center gap-2.5 text-lg font-bold tracking-tight text-navy-900 whitespace-nowrap shrink-0"
          >
            <img
              src={LOGO_URL}
              alt="UPSC ZONE AI Logo"
              referrerPolicy="no-referrer"
              className="h-10 w-auto object-contain mix-blend-multiply shrink-0"
            />
            <span>UPSC ZONE AI</span>
          </a>

          <nav
            aria-label="Main navigation"
            className="flex items-center gap-5 sm:gap-7 text-sm font-medium text-slate-600 overflow-x-auto"
          >
            {(
              [
                { id: 'home', label: 'Home' },
                { id: 'prelims', label: 'Prelims Syllabus' },
                { id: 'mains', label: 'Mains Syllabus' },
                { id: 'resources', label: 'Resources' },
              ] as const
            ).map((item) => (
              <a
                key={item.id}
                href={ROUTE_PATHS[item.id]}
                onClick={(e) => handleLinkClick(e, item.id)}
                className={`whitespace-nowrap shrink-0 transition-colors py-1 border-b-2 ${
                  route === item.id
                    ? 'text-navy-900 border-navy-700 font-semibold'
                    : 'border-transparent hover:text-slate-900'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href={UPSCZONE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-block px-4 py-2 text-xs font-semibold text-white bg-navy-700 rounded-lg hover:bg-navy-800 transition-colors whitespace-nowrap shrink-0"
          >
            Test series
          </a>
        </div>
      </header>

      <main className="flex-1">
        {route === 'home' && (
          <div className="max-w-[1140px] mx-auto px-6 py-12 sm:py-16 space-y-14">
            {/* Hero */}
            <section className="space-y-5 max-w-3xl">
              <p className="text-xs font-semibold text-accent-amber">
                Civil Services Examination · Hindi &amp; English Syllabus
              </p>
              <h1 className="text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.12] tracking-tight text-navy-900 text-balance">
                UPSC Syllabus Analysis by UPSC ZONE AI
              </h1>
              <p className="text-base text-slate-600 leading-relaxed">
                Complete, cleanly organized syllabus for UPSC Prelims and Mains in Hindi and
                English. Select a stage below to read the exact paper-wise syllabus list.
              </p>
              <p className="text-sm text-slate-700 leading-relaxed">
                अपनी तैयारी के लिए{' '}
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
                </a>{' '}
                और{' '}
                <a
                  href={UPSCZONE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-navy-700 font-semibold underline underline-offset-4 hover:text-navy-900"
                >
                  AI Mentor
                </a>{' '}
                उपलब्ध हैं।
              </p>
            </section>

            {/* Two Separate Syllabus Pages Entry */}
            <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white border border-slate-200 rounded-xl p-7 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-semibold text-slate-500">Stage 1 · 400 Marks</p>
                  <h2 className="text-2xl font-bold text-navy-900 mt-2">Prelims Syllabus</h2>
                  <p className="text-sm text-slate-600 mt-0.5">प्रारंभिक परीक्षा पाठ्यक्रम</p>
                  <ul className="mt-5 space-y-2 text-sm text-slate-700">
                    <li>Paper 1: General Studies — 200 Marks (100 Qs)</li>
                    <li>Paper 2: CSAT — 200 Marks (80 Qs, 33% Qualifying)</li>
                    <li>Negative marking: 1/3 (except CSAT decision-making)</li>
                  </ul>
                </div>
                <div className="mt-7 pt-5 border-t border-slate-100">
                  <a
                    href="/prelims"
                    onClick={(e) => handleLinkClick(e, 'prelims')}
                    className="inline-block px-5 py-2.5 text-sm font-semibold text-white bg-navy-700 rounded-lg hover:bg-navy-800 transition-colors"
                  >
                    Open Prelims Syllabus
                  </a>
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-7 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-semibold text-slate-500">
                    Stage 2 · 1750 Written + 275 Interview = 2025 Marks
                  </p>
                  <h2 className="text-2xl font-bold text-navy-900 mt-2">Mains Syllabus</h2>
                  <p className="text-sm text-slate-600 mt-0.5">मुख्य परीक्षा पाठ्यक्रम</p>
                  <ul className="mt-5 space-y-2 text-sm text-slate-700">
                    <li>Essay (250) + GS Papers 1, 2, 3 &amp; 4 (1000)</li>
                    <li>Optional Subject Paper 1 &amp; 2 (500)</li>
                    <li>Qualifying English &amp; Indian Language (300 each, 25%)</li>
                  </ul>
                </div>
                <div className="mt-7 pt-5 border-t border-slate-100">
                  <a
                    href="/mains"
                    onClick={(e) => handleLinkClick(e, 'mains')}
                    className="inline-block px-5 py-2.5 text-sm font-semibold text-white bg-navy-700 rounded-lg hover:bg-navy-800 transition-colors"
                  >
                    Open Mains Syllabus
                  </a>
                </div>
              </div>
            </section>

            {/* Key Figures Strip */}
            <section className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-6 border-t border-slate-200">
              <div>
                <div className="font-mono text-2xl sm:text-3xl font-bold text-navy-900 tabular-nums">
                  2025
                </div>
                <div className="text-sm font-medium text-slate-700 mt-1">Total Merit Marks</div>
              </div>
              <div>
                <div className="font-mono text-2xl sm:text-3xl font-bold text-navy-900 tabular-nums">
                  1750
                </div>
                <div className="text-sm font-medium text-slate-700 mt-1">Mains Written Marks</div>
              </div>
              <div>
                <div className="font-mono text-2xl sm:text-3xl font-bold text-navy-900 tabular-nums">
                  275
                </div>
                <div className="text-sm font-medium text-slate-700 mt-1">Personality Test</div>
              </div>
              <div>
                <div className="font-mono text-2xl sm:text-3xl font-bold text-navy-900 tabular-nums">
                  400
                </div>
                <div className="text-sm font-medium text-slate-700 mt-1">
                  Prelims (GS + CSAT)
                </div>
              </div>
            </section>

            {/* Clean Inline Text Resources Section (no separate domain column, no icons) */}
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
              <div className="divide-y divide-slate-100">
                {ZONE_RESOURCES.map((item) => (
                  <div key={item.id} className="px-6 py-4">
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

        {route === 'prelims' && (
          <PrelimsPage
            language={language}
            onLanguageChange={setLanguage}
            onNavigate={navigate}
          />
        )}

        {route === 'mains' && (
          <MainsPage
            language={language}
            onLanguageChange={setLanguage}
            onNavigate={navigate}
          />
        )}

        {route === 'resources' && (
          <div className="max-w-[1040px] mx-auto px-6 py-10 sm:py-12 space-y-8">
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
        <div className="max-w-[1140px] mx-auto px-6 py-7 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs text-slate-600">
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
            <span className="mx-2 text-slate-300" aria-hidden="true">
              ·
            </span>
            <a
              href="/prelims"
              onClick={(e) => handleLinkClick(e, 'prelims')}
              className="hover:text-navy-900 hover:underline underline-offset-4"
            >
              Prelims Syllabus
            </a>
            <span className="mx-2 text-slate-300" aria-hidden="true">
              ·
            </span>
            <a
              href="/mains"
              onClick={(e) => handleLinkClick(e, 'mains')}
              className="hover:text-navy-900 hover:underline underline-offset-4"
            >
              Mains Syllabus
            </a>
            <span className="mx-2 text-slate-300" aria-hidden="true">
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
