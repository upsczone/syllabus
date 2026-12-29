interface AboutUsPageProps {
  onNavigate: (path: string) => void;
}

export function AboutUsPage({ onNavigate }: AboutUsPageProps) {
  const handleAnchor = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <article className="max-w-[920px] mx-auto px-6 py-10 sm:py-14 space-y-10">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="text-xs text-slate-500 flex items-center gap-1.5">
        <a
          href="/"
          onClick={(e) => handleAnchor(e, '/')}
          className="hover:text-navy-900 hover:underline underline-offset-2"
        >
          Home
        </a>
        <span aria-hidden="true">/</span>
        <span className="font-semibold text-navy-900">About Us</span>
      </nav>

      {/* Title Header */}
      <header className="border-b border-slate-200 pb-8 space-y-3">
        <p className="text-xs font-semibold text-accent-amber">About UPSC ZONE AI</p>
        <h1 className="text-[clamp(2rem,4vw,3.1rem)] font-bold leading-[1.15] tracking-tight text-navy-900 text-balance">
          India&apos;s No. 1 AI Personal Mentor Platform
        </h1>
        <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-[65ch]">
          Built to empower every aspirant across India with structured mentorship, disciplined
          planning, accurate evaluation, and crystal-clear syllabus mastery for UPSC, State PSCs,
          SSC, Banking, and UP examinations.
        </p>
      </header>

      {/* Section 1 */}
      <section className="space-y-4 text-[15px] text-slate-700 leading-relaxed">
        <h2 className="text-2xl font-bold text-navy-900">
          Redefining Civil Services &amp; Competitive Exam Preparation
        </h2>
        <p>
          Preparing for India&apos;s toughest examinations demands more than bulky books and generic
          lectures. Every aspirant has a unique starting point, daily schedule, language comfort,
          and set of weak areas. <strong>UPSC ZONE AI</strong> brings the power of dedicated,
          one-to-one personal mentorship directly to your study desk—available whenever you need
          clarity, direction, or honest feedback.
        </p>
        <p>
          From deciphering a single UPSC Mains directive to building unshakeable command over NCERT
          foundations, UPSC ZONE AI removes confusion at every step. Thousands of focused learners
          trust it for bilingual guidance (Hindi and English), disciplined daily targets, and
          exam-oriented depth that keeps preparation sharp, consistent, and stress-free.
        </p>
      </section>

      {/* Feature Cards Block 1 */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-5 py-2">
        <div className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between">
          <div>
            <p className="text-xs font-semibold text-accent-amber">Practice &amp; Accuracy</p>
            <h3 className="text-xl font-bold text-navy-900 mt-1.5">Start Test Series</h3>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              Attempt syllabus-aligned Prelims mocks, sectional quizzes, and full-length Mains
              practice papers designed to sharpen speed, accuracy, and temperament under real exam
              pressure.
            </p>
          </div>
          <div className="mt-5 pt-4 border-t border-slate-100">
            <a
              href="https://upsczone.in/test-series"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-navy-700 rounded-lg hover:bg-navy-800 transition-colors"
            >
              Start Test Series
            </a>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between">
          <div>
            <p className="text-xs font-semibold text-accent-amber">1-on-1 Guidance</p>
            <h3 className="text-xl font-bold text-navy-900 mt-1.5">Access UPSC ZONE AI</h3>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              Get immediate, thoughtful mentorship tailored to your exam stage, medium, and daily
              doubts—turning complex GS, Polity, Economy, and Ethics topics into clear takeaways.
            </p>
          </div>
          <div className="mt-5 pt-4 border-t border-slate-100">
            <a
              href="https://upsczone.in/ai-mentor"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-navy-700 rounded-lg hover:bg-navy-800 transition-colors"
            >
              Access UPSC ZONE AI
            </a>
          </div>
        </div>
      </section>

      {/* Section 2 */}
      <section className="space-y-4 text-[15px] text-slate-700 leading-relaxed">
        <h2 className="text-2xl font-bold text-navy-900">
          Complete Ecosystem: NCERTs, GS Courses &amp; Smart Planning
        </h2>
        <p>
          What truly separates <strong>UPSC ZONE AI</strong> as India&apos;s No. 1 AI Personal
          Mentor Platform is its seamless integration of every core pillar an aspirant needs. You
          no longer waste precious months jumping across disconnected websites and chaotic PDF
          folders.
        </p>
        <p>
          Begin with crisp, concept-first{' '}
          <a
            href="https://upsczone.in/ncert-courses"
            target="_blank"
            rel="noopener noreferrer"
            className="text-navy-700 font-semibold underline underline-offset-4 hover:text-navy-900"
          >
            NCERT Courses
          </a>{' '}
          to solidify fundamentals across History, Geography, Polity, Economy, and Science. Then
          progress effortlessly into comprehensive{' '}
          <a
            href="https://upsczone.in/gs-courses"
            target="_blank"
            rel="noopener noreferrer"
            className="text-navy-700 font-semibold underline underline-offset-4 hover:text-navy-900"
          >
            GS Courses
          </a>{' '}
          crafted for Prelims and Mains depth—backed by smart revision schedules and structured
          study notes.
        </p>
        <p>
          Stay on track week after week with an adaptive{' '}
          <a
            href="https://upsczone.in/ai-planner"
            target="_blank"
            rel="noopener noreferrer"
            className="text-navy-700 font-semibold underline underline-offset-4 hover:text-navy-900"
          >
            AI Study Planner
          </a>{' '}
          that converts massive syllabi into achievable daily milestones, and uncover hidden
          blind spots using{' '}
          <a
            href="https://upsczone.in/ai-chat-analysis"
            target="_blank"
            rel="noopener noreferrer"
            className="text-navy-700 font-semibold underline underline-offset-4 hover:text-navy-900"
          >
            AI Chat Analysis
          </a>{' '}
          to review your progress, questions, and weak themes with surgical precision.
        </p>
      </section>

      {/* Feature Cards Block 2 */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-5 py-2">
        <div className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between">
          <div>
            <p className="text-xs font-semibold text-accent-amber">Structured Mastery</p>
            <h3 className="text-xl font-bold text-navy-900 mt-1.5">Read NCERT and GS Courses</h3>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              Build an unbreakable foundation from basic NCERT concepts to advanced General Studies
              modules across Prelims and Mains.
            </p>
          </div>
          <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap gap-3">
            <a
              href="https://upsczone.in/gs-courses"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 text-sm font-semibold text-white bg-navy-700 rounded-lg hover:bg-navy-800 transition-colors"
            >
              GS Courses
            </a>
            <a
              href="https://upsczone.in/ncert-courses"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 text-sm font-medium text-navy-800 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors"
            >
              NCERT Courses
            </a>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between">
          <div>
            <p className="text-xs font-semibold text-accent-amber">Digital Library</p>
            <h3 className="text-xl font-bold text-navy-900 mt-1.5">Download E Books</h3>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              Access organized, revision-ready E-Books, NCERT summaries, and GS study resources
              structured directly around official exam syllabi.
            </p>
          </div>
          <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap gap-3">
            <a
              href="https://upsczone.in/ncert-courses"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 text-sm font-semibold text-white bg-navy-700 rounded-lg hover:bg-navy-800 transition-colors"
            >
              Download E Books
            </a>
            <a
              href="https://upsczone.in/gs-courses"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 text-sm font-medium text-navy-800 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors"
            >
              GS Library
            </a>
          </div>
        </div>
      </section>

      {/* Section 3 */}
      <section className="space-y-4 text-[15px] text-slate-700 leading-relaxed">
        <h2 className="text-2xl font-bold text-navy-900">
          Why Aspirants Across India Choose UPSC ZONE AI
        </h2>
        <ul className="space-y-2.5 list-disc pl-5">
          <li>
            <strong>Always-On Personal Mentorship:</strong> Clear conceptual doubts, answer-writing
            structure, and exam strategy whenever you study—day or night.
          </li>
          <li>
            <strong>Bilingual Clarity (Hindi &amp; English):</strong> Purposefully designed so
            aspirants in both Hindi and English mediums get equal rigor and accuracy.
          </li>
          <li>
            <strong>Syllabus-First Discipline:</strong> Every tool—from test series to planner and
            analysis—stays tightly anchored to the official UPSC, State PSC, SSC, Banking, and UP
            exam syllabi.
          </li>
          <li>
            <strong>Data-Driven Consistency:</strong> Convert effort into measurable progress with
            intelligent daily planning and deep chat-based learning insights.
          </li>
        </ul>
      </section>

      {/* Feature Cards Block 3: AI Planner & AI Chat Analysis */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-5 py-2">
        <div className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between">
          <div>
            <p className="text-xs font-semibold text-accent-amber">Daily Discipline</p>
            <h3 className="text-xl font-bold text-navy-900 mt-1.5">Smart Study Planner</h3>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              Plan realistic weekly targets, balance static subjects with current affairs, and
              finish revisions ahead of exam day with the AI Planner.
            </p>
          </div>
          <div className="mt-5 pt-4 border-t border-slate-100">
            <a
              href="https://upsczone.in/ai-planner"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-navy-700 rounded-lg hover:bg-navy-800 transition-colors"
            >
              Open AI Planner
            </a>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between">
          <div>
            <p className="text-xs font-semibold text-accent-amber">Performance Insights</p>
            <h3 className="text-xl font-bold text-navy-900 mt-1.5">AI Chat Analysis</h3>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              Review your past mentor sessions, track recurring weak subjects, and discover exact
              topics that deserve your next focused revision block.
            </p>
          </div>
          <div className="mt-5 pt-4 border-t border-slate-100">
            <a
              href="https://upsczone.in/ai-chat-analysis"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-navy-700 rounded-lg hover:bg-navy-800 transition-colors"
            >
              Open AI Chat Analysis
            </a>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-navy-900 text-white rounded-xl p-8 space-y-4">
        <h2 className="text-2xl font-bold">
          Begin Your Smarter Preparation Journey Today
        </h2>
        <p className="text-sm text-slate-200 leading-relaxed max-w-[65ch]">
          Whether you are targeting UPSC CSE, EPFO, CDS, NDA, UPPSC, UKPSC, MPPSC, BPSC, RAS, SSC
          CGL, CHSL, Banking, UP PET, or UPSI—UPSC ZONE AI stands beside you as a trusted personal
          mentor built for real exam success.
        </p>
        <div className="pt-2 flex flex-wrap items-center gap-3">
          <a
            href="https://upsczone.in/apps"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 text-sm font-semibold text-navy-900 bg-white rounded-lg hover:bg-slate-100 transition-colors"
          >
            Top No. 1 Education Platform
          </a>
          <a
            href="/"
            onClick={(e) => handleAnchor(e, '/')}
            className="px-5 py-2.5 text-sm font-medium text-white border border-white/30 rounded-lg hover:bg-white/10 transition-colors"
          >
            Browse All Syllabi
          </a>
        </div>
      </section>
    </article>
  );
}
