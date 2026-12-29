import { useState } from 'react';
import {
  LanguageMode,
  MAINS_MARKS_TABLE,
  OFFICIAL_PDF_URL,
  SYLLABUS_PAPERS,
  UPSCZONE_URL,
} from '../data/syllabusData';

interface MainsPageProps {
  language: LanguageMode;
  onLanguageChange: (mode: LanguageMode) => void;
  onNavigate: (path: string) => void;
}

type MainsTab =
  | 'all'
  | 'structure'
  | 'mains-essay'
  | 'mains-gs1'
  | 'mains-gs2'
  | 'mains-gs3'
  | 'mains-gs4'
  | 'mains-optional'
  | 'mains-qualifying';

const MAINS_TABS: { id: MainsTab; label: string }[] = [
  { id: 'all', label: 'All Papers' },
  { id: 'structure', label: 'Marks Table' },
  { id: 'mains-essay', label: 'Essay' },
  { id: 'mains-gs1', label: 'GS-1' },
  { id: 'mains-gs2', label: 'GS-2' },
  { id: 'mains-gs3', label: 'GS-3' },
  { id: 'mains-gs4', label: 'GS-4' },
  { id: 'mains-optional', label: 'Optional' },
  { id: 'mains-qualifying', label: 'Qualifying' },
];

export function MainsPage({ language, onLanguageChange, onNavigate }: MainsPageProps) {
  const [activeTab, setActiveTab] = useState<MainsTab>('all');

  const mainsPapers = SYLLABUS_PAPERS.filter(
    (p) => p.stage === 'mains_gs' || p.stage === 'optional_qualifying'
  );

  const visiblePapers =
    activeTab === 'all'
      ? mainsPapers
      : activeTab === 'structure'
        ? []
        : mainsPapers.filter((p) => p.id === activeTab);

  const showStructure = activeTab === 'all' || activeTab === 'structure';

  return (
    <div className="max-w-[1140px] mx-auto px-6 py-10 sm:py-12 space-y-10">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="text-xs text-slate-500 flex flex-wrap items-center gap-1.5">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          className="hover:text-navy-900 hover:underline underline-offset-2"
        >
          Home
        </a>
        <span aria-hidden="true">/</span>
        <span>UPSC</span>
        <span aria-hidden="true">/</span>
        <span>CSE</span>
        <span aria-hidden="true">/</span>
        <span className="font-semibold text-navy-900">Mains</span>
      </nav>

      {/* Page Header */}
      <div className="border-b border-slate-200 pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-accent-amber">
            Stage 2 · Mains Examination (1750 Written + 275 Interview = 2025 Marks)
          </p>
          <h1 className="mt-1.5 text-3xl sm:text-4xl font-bold tracking-tight text-navy-900">
            {language === 'hi'
              ? 'यूपीएससी मुख्य परीक्षा पाठ्यक्रम'
              : 'UPSC Mains Syllabus'}
          </h1>
          {language === 'bilingual' && (
            <p className="text-base text-slate-600 mt-1">यूपीएससी मुख्य परीक्षा पाठ्यक्रम</p>
          )}
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg self-start sm:self-auto">
          {(
            [
              { key: 'bilingual', label: 'Bilingual' },
              { key: 'hi', label: 'हिन्दी' },
              { key: 'en', label: 'English' },
            ] as const
          ).map((opt) => (
            <button
              key={opt.key}
              type="button"
              onClick={() => onLanguageChange(opt.key)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                language === opt.key
                  ? 'bg-navy-700 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Clean Paper Filter Bar */}
      <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 rounded-lg w-fit max-w-full">
        {MAINS_TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === tab.id
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Mains Exam Structure Table */}
      {showStructure && (
        <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="px-6 py-5 bg-slate-50 border-b border-slate-200 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
            <h2 className="text-xl font-semibold text-navy-900">
              {language === 'hi'
                ? 'मुख्य परीक्षा की वर्तमान प्रणाली'
                : 'Mains Exam Structure & Marks'}
            </h2>
            <span className="text-xs text-slate-500">** Qualifying — not counted for merit</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-xs font-semibold text-slate-600 bg-slate-50/50">
                  <th className="py-3 px-6 whitespace-nowrap">Paper</th>
                  <th className="py-3 px-6">Subject</th>
                  <th className="py-3 px-6 text-right whitespace-nowrap">Marks</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {MAINS_MARKS_TABLE.map((row) => (
                  <tr key={row.id}>
                    <td className="py-3 px-6 font-medium text-slate-900 whitespace-nowrap">
                      {language === 'hi' ? row.paperLabelHi : row.paperLabelEn}
                      {language === 'bilingual' && (
                        <span className="block text-xs font-normal text-slate-500">
                          {row.paperLabelHi}
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-6 text-slate-700">
                      {language === 'hi' ? (
                        row.subjectHi
                      ) : language === 'en' ? (
                        row.subjectEn
                      ) : (
                        <>
                          <span className="block text-slate-900">{row.subjectEn}</span>
                          <span className="block text-xs text-slate-600 mt-0.5">
                            {row.subjectHi}
                          </span>
                        </>
                      )}
                    </td>
                    <td className="py-3 px-6 text-right font-mono font-semibold text-slate-900 tabular-nums whitespace-nowrap">
                      {row.marks}
                      {!row.isMerit && <span className="text-accent-amber">**</span>}
                    </td>
                  </tr>
                ))}
                <tr className="bg-slate-50 border-t border-slate-200 font-semibold text-slate-900">
                  <td className="py-3 px-6" colSpan={2}>
                    {language === 'hi'
                      ? 'उप-योग (लिखित परीक्षा)'
                      : language === 'en'
                        ? 'Subtotal (Written Exam)'
                        : 'Subtotal (Written Exam) · उप-योग (लिखित परीक्षा)'}
                  </td>
                  <td className="py-3 px-6 text-right font-mono tabular-nums">1750</td>
                </tr>
                <tr className="bg-slate-50 border-t border-slate-100 text-slate-800">
                  <td className="py-3 px-6" colSpan={2}>
                    {language === 'hi'
                      ? 'व्यक्तित्व परीक्षण'
                      : language === 'en'
                        ? 'Personality Test (Interview)'
                        : 'Personality Test · व्यक्तित्व परीक्षण'}
                  </td>
                  <td className="py-3 px-6 text-right font-mono font-semibold tabular-nums">275</td>
                </tr>
                <tr className="bg-navy-900 text-white font-semibold">
                  <td className="py-3.5 px-6" colSpan={2}>
                    {language === 'hi'
                      ? 'कुल योग'
                      : language === 'en'
                        ? 'Grand Total'
                        : 'Grand Total · कुल योग'}
                  </td>
                  <td className="py-3.5 px-6 text-right font-mono tabular-nums">2025</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="px-6 py-4 bg-slate-50/60 border-t border-slate-200 text-xs text-slate-600 leading-relaxed space-y-1">
            <p>
              <strong>Language Rule:</strong> Question papers are published in English and Hindi.
              Candidates may write answers in any of the 22 Eighth Schedule languages (uniform
              medium across papers, except Literature optional which is written in that language’s
              script).
            </p>
            <p>
              <strong>Qualifying Minimum:</strong> Both qualifying language papers require at least
              25% (75 out of 300 marks) each for Essay, GS, and Optional papers to be evaluated.
            </p>
          </div>
        </section>
      )}

      {/* Paper-by-Paper Official Syllabus Tables */}
      {visiblePapers.map((paper) => (
        <section key={paper.id} className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="px-6 py-5 bg-slate-50 border-b border-slate-200 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
            <div>
              <p className="text-xs font-semibold text-navy-700">{paper.code}</p>
              <h2 className="text-xl font-semibold text-navy-900 mt-0.5">
                {language === 'hi' ? paper.titleHi : paper.titleEn}
              </h2>
              {language === 'bilingual' && (
                <p className="text-sm text-slate-600 mt-0.5">{paper.titleHi}</p>
              )}
            </div>
            <span
              className={`font-mono text-xs font-semibold whitespace-nowrap shrink-0 tabular-nums ${
                paper.isMerit ? 'text-navy-700' : 'text-accent-amber'
              }`}
            >
              {paper.marks} Marks · {paper.isMerit ? 'Merit' : 'Qualifying (25%)'}
            </span>
          </div>

          {(paper.overviewEn || paper.overviewHi) && (
            <div className="px-6 py-4 border-b border-slate-100 text-sm text-slate-700 leading-relaxed bg-white">
              {language !== 'hi' && <p>{paper.overviewEn}</p>}
              {language !== 'en' && (
                <p className={language === 'bilingual' ? 'text-xs text-slate-600 mt-1.5' : ''}>
                  {paper.overviewHi}
                </p>
              )}
            </div>
          )}

          {language === 'bilingual' ? (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50/50 text-xs font-semibold text-slate-600">
                    <th className="py-3 px-5 w-14 whitespace-nowrap">S.No.</th>
                    <th className="py-3 px-5 w-1/2">विषय (Hindi)</th>
                    <th className="py-3 px-5 w-1/2">Topic (English)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm align-top">
                  {paper.topics.map((topic) => (
                    <tr key={topic.id}>
                      <td className="py-4 px-5 font-mono font-semibold text-slate-500 tabular-nums whitespace-nowrap">
                        {topic.number}.
                      </td>
                      <td className="py-4 px-5 text-slate-800 leading-relaxed border-r border-slate-100">
                        {topic.hi}
                      </td>
                      <td className="py-4 px-5 text-slate-800 leading-relaxed">{topic.en}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <ol className="divide-y divide-slate-100">
              {paper.topics.map((topic) => (
                <li key={topic.id} className="px-6 py-4 flex items-start gap-4">
                  <span className="font-mono text-sm font-semibold text-slate-400 tabular-nums w-10 shrink-0 pt-0.5">
                    {topic.number}.
                  </span>
                  <p className="text-[15px] text-slate-800 leading-relaxed">
                    {language === 'hi' ? topic.hi : topic.en}
                  </p>
                </li>
              ))}
            </ol>
          )}
        </section>
      ))}

      {/* Footer Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-slate-200 text-sm">
        <div className="flex flex-wrap items-center gap-5">
          <a
            href="/upsc/cse/prelims"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/upsc/cse/prelims');
            }}
            className="font-semibold text-navy-700 underline underline-offset-4 hover:text-navy-900"
          >
            Go to Prelims Syllabus
          </a>
          <a
            href={OFFICIAL_PDF_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-600 underline underline-offset-4 hover:text-navy-900"
          >
            Original Syllabus PDF
          </a>
        </div>
        <p className="text-xs text-slate-600">
          Prepare with{' '}
          <a
            href={UPSCZONE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-navy-700 font-medium underline underline-offset-4 hover:text-navy-900"
          >
            AI answer Check
          </a>
          ,{' '}
          <a
            href={UPSCZONE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-navy-700 font-medium underline underline-offset-4 hover:text-navy-900"
          >
            Courses
          </a>
          , and{' '}
          <a
            href={UPSCZONE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-navy-700 font-medium underline underline-offset-4 hover:text-navy-900"
          >
            AI Mentor
          </a>
          .
        </p>
      </div>
    </div>
  );
}
