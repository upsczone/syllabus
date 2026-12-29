import { GenericExamPageData } from '../data/allExamsData';
import { LanguageMode, OFFICIAL_PDF_URL, UPSCZONE_URL } from '../data/syllabusData';

interface GenericExamPageProps {
  exam: GenericExamPageData;
  language: LanguageMode;
  onLanguageChange: (mode: LanguageMode) => void;
  onNavigate: (path: string) => void;
}

export function GenericExamPage({
  exam,
  language,
  onLanguageChange,
  onNavigate,
}: GenericExamPageProps) {
  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="max-w-[1080px] mx-auto px-6 py-10 sm:py-12 space-y-10">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="text-xs text-slate-500 flex flex-wrap items-center gap-1.5">
        <a
          href="/"
          onClick={(e) => handleLink(e, '/')}
          className="hover:text-navy-900 hover:underline underline-offset-2"
        >
          Home
        </a>
        <span aria-hidden="true">/</span>
        <span>{exam.mainGroup}</span>
        <span aria-hidden="true">/</span>
        <span className="font-medium text-slate-700">{exam.subGroup}</span>
        <span aria-hidden="true">/</span>
        <span className="font-semibold text-navy-900">{exam.stageLabel}</span>
      </nav>

      {/* Page Header */}
      <div className="border-b border-slate-200 pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-accent-amber">{exam.metaSummary}</p>
          <h1 className="mt-1.5 text-3xl sm:text-4xl font-bold tracking-tight text-navy-900">
            {language === 'hi' ? exam.titleHi : exam.titleEn}
          </h1>
          {language === 'bilingual' && (
            <p className="text-base text-slate-600 mt-1">{exam.titleHi}</p>
          )}
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg self-start sm:self-auto shrink-0">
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

      {/* Highlights */}
      {exam.highlights.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-base font-semibold text-navy-900">
            {language === 'hi' ? 'परीक्षा प्रणाली के मुख्य बिंदु' : 'Exam Pattern Highlights'}
          </h2>
          <ul className="space-y-2.5 text-sm text-slate-700 leading-relaxed list-disc pl-5">
            {exam.highlights.map((item, idx) => (
              <li key={idx}>
                {language !== 'hi' && <span className="text-slate-900">{item.en}</span>}
                {language === 'bilingual' && (
                  <span className="block text-slate-600 text-[13px] mt-0.5">{item.hi}</span>
                )}
                {language === 'hi' && <span className="text-slate-900">{item.hi}</span>}
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Pattern Table */}
      {exam.patternTable && (
        <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="px-6 py-4 bg-slate-50 border-b border-slate-200">
            <h2 className="text-lg font-semibold text-navy-900">
              {language === 'hi' ? exam.patternTable.titleHi : exam.patternTable.titleEn}
            </h2>
            {language === 'bilingual' && (
              <p className="text-xs text-slate-600 mt-0.5">{exam.patternTable.titleHi}</p>
            )}
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/50 text-xs font-semibold text-slate-600">
                  <th className="py-3 px-6 whitespace-nowrap">Paper</th>
                  <th className="py-3 px-6">Subject</th>
                  <th className="py-3 px-6 text-right whitespace-nowrap">Marks</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {exam.patternTable.rows.map((row, idx) => (
                  <tr
                    key={`${row.paper}-${idx}`}
                    className={row.isTotal ? 'bg-navy-900 text-white font-semibold' : ''}
                  >
                    <td
                      className={`py-3 px-6 whitespace-nowrap ${
                        row.isTotal ? 'text-white' : 'font-medium text-slate-900'
                      }`}
                    >
                      {row.paper}
                    </td>
                    <td className="py-3 px-6">
                      {language === 'hi' ? (
                        <span>{row.subjectHi}</span>
                      ) : language === 'en' ? (
                        <span>{row.subjectEn}</span>
                      ) : (
                        <>
                          <span className={row.isTotal ? 'text-white block' : 'text-slate-900 block'}>
                            {row.subjectEn}
                          </span>
                          <span
                            className={`text-xs block mt-0.5 ${
                              row.isTotal ? 'text-slate-300' : 'text-slate-600'
                            }`}
                          >
                            {row.subjectHi}
                          </span>
                        </>
                      )}
                    </td>
                    <td
                      className={`py-3 px-6 text-right font-mono font-semibold tabular-nums whitespace-nowrap ${
                        row.isTotal ? 'text-white' : 'text-slate-900'
                      }`}
                    >
                      {row.marks}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Syllabus Sections */}
      {exam.sections.map((section) => (
        <section key={section.id} className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="px-6 py-5 bg-slate-50 border-b border-slate-200 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
            <div>
              <h2 className="text-xl font-semibold text-navy-900">
                {language === 'hi' ? section.titleHi : section.titleEn}
              </h2>
              {language === 'bilingual' && (
                <p className="text-sm text-slate-600 mt-0.5">{section.titleHi}</p>
              )}
            </div>
            <span className="font-mono text-xs font-semibold text-navy-700 whitespace-nowrap shrink-0 tabular-nums">
              {section.badge}
            </span>
          </div>

          <ol className="divide-y divide-slate-100">
            {section.topics.map((topic) => (
              <li key={`${section.id}-${topic.number}`} className="px-6 py-4 flex items-start gap-4">
                <span className="font-mono text-sm font-semibold text-slate-400 tabular-nums w-12 shrink-0 pt-0.5">
                  {topic.number}.
                </span>
                <div className="flex-1 min-w-0">
                  {language !== 'hi' && (
                    <p className="text-[15px] text-slate-900 leading-relaxed">{topic.en}</p>
                  )}
                  {language !== 'en' && (
                    <p
                      className={`leading-relaxed ${
                        language === 'bilingual'
                          ? 'text-sm text-slate-600 mt-1'
                          : 'text-[15px] text-slate-900'
                      }`}
                    >
                      {topic.hi}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </section>
      ))}

      {/* Bottom Navigation & Inline Links */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-slate-200 text-sm">
        <div className="flex flex-wrap items-center gap-5">
          {exam.siblingLink && (
            <a
              href={exam.siblingLink.path}
              onClick={(e) => handleLink(e, exam.siblingLink!.path)}
              className="font-semibold text-navy-700 underline underline-offset-4 hover:text-navy-900"
            >
              {exam.siblingLink.label}
            </a>
          )}
          <a
            href={OFFICIAL_PDF_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-600 underline underline-offset-4 hover:text-navy-900"
          >
            Open Original PDF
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
            Test series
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
          ,{' '}
          <a
            href={UPSCZONE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-navy-700 font-medium underline underline-offset-4 hover:text-navy-900"
          >
            NCERT Notes
          </a>
          ,{' '}
          <a
            href={UPSCZONE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-navy-700 font-medium underline underline-offset-4 hover:text-navy-900"
          >
            AI answer Check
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
