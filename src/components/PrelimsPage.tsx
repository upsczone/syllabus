import {
  LanguageMode,
  OFFICIAL_PDF_URL,
  SYLLABUS_PAPERS,
  UPSCZONE_URL,
} from '../data/syllabusData';

interface PrelimsPageProps {
  language: LanguageMode;
  onLanguageChange: (mode: LanguageMode) => void;
  onNavigate: (path: string) => void;
}

export function PrelimsPage({ language, onLanguageChange, onNavigate }: PrelimsPageProps) {
  const gsPaper = SYLLABUS_PAPERS.find((p) => p.id === 'prelims-gs');
  const csatPaper = SYLLABUS_PAPERS.find((p) => p.id === 'prelims-csat');

  const prelimsHighlights = [
    {
      hi: 'दोनों प्रश्नपत्र 200-200 अंकों के होते हैं। सामान्य अध्ययन में 2-2 अंकों के 100 प्रश्न और सीसैट में 2.5-2.5 अंकों के 80 प्रश्न होते हैं।',
      en: 'Both papers carry 200 marks each: General Studies (100 questions × 2 marks) and CSAT (80 questions × 2.5 marks).',
    },
    {
      hi: 'दोनों प्रश्नपत्रों में 1/3 नेगेटिव मार्किंग लागू है (3 गलत उत्तरों पर 1 सही उत्तर के बराबर अंक कटते हैं)। सीसैट में निर्णयन क्षमता संबंधी प्रश्नों पर गलत उत्तर के अंक नहीं काटे जाते।',
      en: 'Negative marking of 1/3 applies to both papers (3 wrong answers deduct 1 right answer mark). No negative marking applies to CSAT decision-making questions.',
    },
    {
      hi: 'सीसैट केवल क्वालिफाइंग पेपर है। उत्तीर्ण होने के लिए न्यूनतम 33% अंक (लगभग 27 प्रश्न या 66 अंक) अनिवार्य हैं। कट-ऑफ केवल प्रथम प्रश्नपत्र (सामान्य अध्ययन) से तय होता है।',
      en: 'CSAT is qualifying only (33% minimum, approx. 27 questions or 66 marks). The Prelims cut-off is determined exclusively by Paper 1 (General Studies).',
    },
  ];

  return (
    <div className="max-w-[1040px] mx-auto px-6 py-10 sm:py-12 space-y-10">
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
        <span className="font-semibold text-navy-900">Prelims</span>
      </nav>

      {/* Page Header */}
      <div className="border-b border-slate-200 pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-accent-amber">
            Stage 1 · Preliminary Examination
          </p>
          <h1 className="mt-1.5 text-3xl sm:text-4xl font-bold tracking-tight text-navy-900">
            {language === 'hi'
              ? 'यूपीएससी प्रारंभिक परीक्षा पाठ्यक्रम'
              : 'UPSC Prelims Syllabus'}
          </h1>
          {language === 'bilingual' && (
            <p className="text-base text-slate-600 mt-1">यूपीएससी प्रारंभिक परीक्षा पाठ्यक्रम</p>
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

      {/* Exam Pattern Key Points */}
      <section className="space-y-3">
        <h2 className="text-base font-semibold text-navy-900">
          {language === 'hi' ? 'परीक्षा प्रणाली के मुख्य बिंदु' : 'Prelims Examination Pattern'}
        </h2>
        <ul className="space-y-2.5 text-sm text-slate-700 leading-relaxed list-disc pl-5">
          {prelimsHighlights.map((item, idx) => (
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

      {/* Paper 1: General Studies */}
      {gsPaper && (
        <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="px-6 py-5 bg-slate-50 border-b border-slate-200 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
            <div>
              <h2 className="text-xl font-semibold text-navy-900">
                {language === 'hi' ? gsPaper.titleHi : gsPaper.titleEn}
              </h2>
              {language === 'bilingual' && (
                <p className="text-sm text-slate-600 mt-0.5">{gsPaper.titleHi}</p>
              )}
            </div>
            <span className="font-mono text-xs font-semibold text-navy-700 whitespace-nowrap shrink-0 tabular-nums">
              200 Marks · 100 Qs · Cut-off Paper
            </span>
          </div>

          <ol className="divide-y divide-slate-100">
            {gsPaper.topics.map((topic) => (
              <li key={topic.id} className="px-6 py-4 flex items-start gap-4">
                <span className="font-mono text-sm font-semibold text-slate-400 tabular-nums w-6 shrink-0 pt-0.5">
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
      )}

      {/* Paper 2: CSAT */}
      {csatPaper && (
        <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="px-6 py-5 bg-slate-50 border-b border-slate-200 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
            <div>
              <h2 className="text-xl font-semibold text-navy-900">
                {language === 'hi' ? csatPaper.titleHi : csatPaper.titleEn}
              </h2>
              {language === 'bilingual' && (
                <p className="text-sm text-slate-600 mt-0.5">{csatPaper.titleHi}</p>
              )}
            </div>
            <span className="font-mono text-xs font-semibold text-accent-amber whitespace-nowrap shrink-0 tabular-nums">
              200 Marks · 80 Qs · Qualifying (33%)
            </span>
          </div>

          <ol className="divide-y divide-slate-100">
            {csatPaper.topics.map((topic) => (
              <li key={topic.id} className="px-6 py-4 flex items-start gap-4">
                <span className="font-mono text-sm font-semibold text-slate-400 tabular-nums w-6 shrink-0 pt-0.5">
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
      )}

      {/* Note & Page Navigation */}
      <div className="pt-2 space-y-5">
        <p className="text-sm text-slate-600 leading-relaxed">
          <span className="font-semibold text-slate-900">
            {language === 'hi' ? 'नोट:' : 'Note:'}
          </span>{' '}
          {language === 'hi'
            ? 'प्रारंभिक परीक्षा में वस्तुनिष्ठ प्रकृति (Objective type) के प्रश्न पूछे जाते हैं, जिनमें प्रत्येक प्रश्न के चार विकल्प (a, b, c और d) होते हैं।'
            : 'Both Prelims papers consist of objective type multiple-choice questions (options a, b, c, and d).'}
        </p>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-slate-200 text-sm">
          <div className="flex flex-wrap items-center gap-5">
            <a
              href="/upsc/cse/mains"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/upsc/cse/mains');
              }}
              className="font-semibold text-navy-700 underline underline-offset-4 hover:text-navy-900"
            >
              Go to Mains Syllabus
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
            Explore{' '}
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
            , and{' '}
            <a
              href={UPSCZONE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-navy-700 font-medium underline underline-offset-4 hover:text-navy-900"
            >
              NCERT Notes
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
