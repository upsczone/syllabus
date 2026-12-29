import { useEffect, useMemo, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import { ALL_EXAM_PAGES } from '../data/allExamsData';
import { NAV_GROUPS } from '../data/navConfig';
import { SYLLABUS_PAPERS, UPSCZONE_URL, ZONE_RESOURCES } from '../data/syllabusData';

export interface SearchEntry {
  id: string;
  type: 'Exam Page' | 'Syllabus Topic' | 'Resource';
  title: string;
  subtitle?: string;
  breadcrumb: string;
  url: string;
  external?: boolean;
  searchText: string;
}

function buildSearchIndex(): SearchEntry[] {
  const entries: SearchEntry[] = [];

  // 1. All Exam Pages from navConfig
  for (const group of NAV_GROUPS) {
    for (const exam of group.items) {
      for (const child of exam.children) {
        entries.push({
          id: `nav-${child.path}`,
          type: 'Exam Page',
          title: `${exam.label} — ${child.label}`,
          subtitle: `${exam.fullName}${child.subtitle ? ` · ${child.subtitle}` : ''}`,
          breadcrumb: `${group.label} / ${exam.label} / ${child.label}`,
          url: child.path,
          searchText: [
            group.label,
            exam.label,
            exam.fullName,
            child.label,
            child.labelHi,
            child.subtitle || '',
          ]
            .join(' ')
            .toLowerCase(),
        });
      }
    }
  }

  // 2. Detailed UPSC CSE Prelims & Mains Syllabus Topics (PDF bilingual data)
  for (const paper of SYLLABUS_PAPERS) {
    const isPrelims = paper.stage === 'prelims';
    const path = isPrelims ? '/upsc/cse/prelims' : '/upsc/cse/mains';
    const stageLabel = isPrelims ? 'Prelims' : 'Mains';

    for (const topic of paper.topics) {
      entries.push({
        id: `cse-${paper.id}-${topic.id}`,
        type: 'Syllabus Topic',
        title: topic.en,
        subtitle: topic.hi,
        breadcrumb: `UPSC / CSE / ${stageLabel} / ${paper.code}`,
        url: path,
        searchText: [
          'UPSC',
          'CSE',
          'IAS',
          stageLabel,
          paper.code,
          paper.titleEn,
          paper.titleHi,
          topic.en,
          topic.hi,
          topic.subtopics.join(' '),
        ]
          .join(' ')
          .toLowerCase(),
      });
    }
  }

  // 3. Detailed Topics & Table Rows from all other 13 exams
  for (const exam of Object.values(ALL_EXAM_PAGES)) {
    for (const section of exam.sections) {
      for (const topic of section.topics) {
        entries.push({
          id: `exam-${exam.path}-${section.id}-${topic.number}`,
          type: 'Syllabus Topic',
          title: topic.en,
          subtitle: topic.hi,
          breadcrumb: `${exam.mainGroup} / ${exam.subGroup} / ${exam.stageLabel} / ${section.titleEn}`,
          url: exam.path,
          searchText: [
            exam.mainGroup,
            exam.subGroup,
            exam.stageLabel,
            exam.titleEn,
            exam.titleHi,
            section.titleEn,
            section.titleHi,
            topic.en,
            topic.hi,
          ]
            .join(' ')
            .toLowerCase(),
        });
      }
    }

    if (exam.patternTable) {
      for (const row of exam.patternTable.rows) {
        if (row.isTotal) continue;
        entries.push({
          id: `tbl-${exam.path}-${row.paper}-${row.subjectEn}`,
          type: 'Syllabus Topic',
          title: `${row.paper}: ${row.subjectEn}`,
          subtitle: `${row.subjectHi} · ${row.marks} marks`,
          breadcrumb: `${exam.mainGroup} / ${exam.subGroup} / ${exam.stageLabel}`,
          url: exam.path,
          searchText: [
            exam.mainGroup,
            exam.subGroup,
            exam.stageLabel,
            row.paper,
            row.subjectEn,
            row.subjectHi,
            row.marks,
          ]
            .join(' ')
            .toLowerCase(),
        });
      }
    }
  }

  // 4. Preparation Resources (direct links to upsczone.in, no icons)
  for (const res of ZONE_RESOURCES) {
    entries.push({
      id: `res-${res.id}`,
      type: 'Resource',
      title: `${res.name} (${res.titleHi})`,
      subtitle: res.descriptionEn,
      breadcrumb: `UPSC ZONE AI / ${res.bestFor}`,
      url: UPSCZONE_URL,
      external: true,
      searchText: [res.name, res.titleHi, res.descriptionEn, res.descriptionHi, res.bestFor]
        .join(' ')
        .toLowerCase(),
    });
  }

  return entries;
}

const POPULAR_QUERIES = ['Polity', 'UPPSC', 'SSC CGL', 'CSAT', 'Ethics', 'BPSC', 'UPSI', 'संविधान'];

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (path: string) => void;
}

export function SearchModal({ isOpen, onClose, onNavigate }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const searchIndex = useMemo(() => buildSearchIndex(), []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      // Show top exam pages when empty
      return searchIndex.filter((item) => item.type === 'Exam Page').slice(0, 10);
    }

    const terms = q.split(/\s+/).filter(Boolean);
    const matched = searchIndex.filter((item) =>
      terms.every((term) => item.searchText.includes(term))
    );

    // Prioritize exact Exam Page matches, then Resources, then Syllabus Topics
    const rank = (item: SearchEntry) => {
      const titleLower = item.title.toLowerCase();
      if (item.type === 'Exam Page' && titleLower.includes(q)) return 0;
      if (item.type === 'Exam Page') return 1;
      if (item.type === 'Resource') return 2;
      if (titleLower.includes(q)) return 3;
      return 4;
    };

    return matched.sort((a, b) => rank(a) - rank(b)).slice(0, 24);
  }, [query, searchIndex]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    setQuery('');
    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 20);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  const handleSelect = (item: SearchEntry) => {
    onClose();
    if (item.external) {
      window.open(item.url, '_blank', 'noopener,noreferrer');
    } else {
      onNavigate(item.url);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (results.length ? (prev + 1) % results.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) =>
        results.length ? (prev - 1 + results.length) % results.length : 0
      );
    } else if (e.key === 'Enter' && results[activeIndex]) {
      e.preventDefault();
      handleSelect(results[activeIndex]);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-900/50 backdrop-blur-[2px] px-4 pt-[10vh] pb-6"
      role="dialog"
      aria-modal="true"
      aria-label="Search syllabus"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="w-full max-w-2xl bg-white border border-slate-200 rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh]"
        onKeyDown={handleKeyDown}
      >
        {/* Search Input Header */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-200">
          <Search className="w-5 h-5 text-slate-400 shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search exams or topics in English or Hindi (e.g., UPPSC, Polity, संविधान)..."
            className="flex-1 text-sm sm:text-base text-slate-900 placeholder:text-slate-400 bg-transparent focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search query"
              className="text-xs font-medium text-slate-500 hover:text-slate-900 px-2 py-1 cursor-pointer"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search popup"
            className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Quick Suggestions when empty */}
        {!query.trim() && (
          <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-100 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs">
            <span className="text-slate-500 font-medium">Quick search:</span>
            {POPULAR_QUERIES.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => setQuery(term)}
                className="text-navy-700 font-medium hover:underline underline-offset-2 cursor-pointer"
              >
                {term}
              </button>
            ))}
          </div>
        )}

        {/* Live Results List */}
        <div className="overflow-y-auto divide-y divide-slate-100 flex-1">
          {results.length === 0 ? (
            <div className="px-6 py-12 text-center">
              <p className="text-sm font-medium text-slate-900">
                No results found for “{query}”
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Try another keyword in English or Hindi (e.g., UPSC, Mains, History, GS-2, SSC,
                Bank, UP PET).
              </p>
            </div>
          ) : (
            results.map((item, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => handleSelect(item)}
                  className={`w-full text-left px-5 py-3.5 transition-colors cursor-pointer ${
                    isSelected ? 'bg-navy-50/80' : 'hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3 text-[11px] text-slate-500 mb-1">
                    <span className="truncate">{item.breadcrumb}</span>
                    <span className="font-medium text-navy-700 shrink-0 whitespace-nowrap">
                      {item.type}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-navy-900 line-clamp-2 leading-snug">
                    {item.title}
                  </p>
                  {item.subtitle && (
                    <p className="text-xs text-slate-600 mt-0.5 line-clamp-1">{item.subtitle}</p>
                  )}
                </button>
              );
            })
          )}
        </div>

        {/* Clean Footer Hint */}
        <div className="px-4 py-2.5 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-500">
          <span className="tabular-nums">
            {query.trim()
              ? `${results.length} live result${results.length === 1 ? '' : 's'} shown`
              : `Searching ${searchIndex.length} live exams & syllabus topics`}
          </span>
          <span className="hidden sm:inline">Use ↑ ↓ to navigate · Enter to open · Esc to close</span>
        </div>
      </div>
    </div>
  );
}
