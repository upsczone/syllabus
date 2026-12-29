import { useEffect, useRef, useState } from 'react';
import { ChevronDown, ChevronRight, Menu, Search, X } from 'lucide-react';
import { NAV_GROUPS, NavMainGroup } from '../data/navConfig';
import { UPSCZONE_URL } from '../data/syllabusData';
import { SearchModal } from './SearchModal';

const LOGO_URL = '/assets/aistudio/Picsart_26-12-04_19-46-04-285_0acdcea3.jpg';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

export function Navbar({ currentPath, onNavigate }: NavbarProps) {
  const [openDesktopGroup, setOpenDesktopGroup] = useState<'upsc' | 'state-psc' | 'other' | null>(
    null
  );
  const [activeSubId, setActiveSubId] = useState<string>('cse');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpandedMain, setMobileExpandedMain] = useState<
    'upsc' | 'state-psc' | 'other' | null
  >('upsc');
  const [mobileExpandedSub, setMobileExpandedSub] = useState<string | null>('cse');
  const [searchOpen, setSearchOpen] = useState(false);

  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpenDesktopGroup(null);
        setMobileOpen(false);
        setSearchOpen((prev) => !prev);
        return;
      }
      if (e.key === 'Escape') {
        setOpenDesktopGroup(null);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDesktopGroup(null);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  const openGroup = (group: NavMainGroup) => {
    setOpenDesktopGroup(group.id);
    if (!group.items.some((item) => item.id === activeSubId)) {
      setActiveSubId(group.items[0].id);
    }
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    setOpenDesktopGroup(null);
    setMobileOpen(false);
    onNavigate(path);
  };

  const isGroupActive = (groupId: 'upsc' | 'state-psc' | 'other') => {
    if (groupId === 'upsc') {
      return (
        currentPath.startsWith('/upsc/') ||
        currentPath === '/prelims' ||
        currentPath === '/mains'
      );
    }
    if (groupId === 'state-psc') {
      return currentPath.startsWith('/state-psc/');
    }
    return (
      currentPath.startsWith('/ssc/') ||
      currentPath.startsWith('/bank/') ||
      currentPath.startsWith('/up/')
    );
  };

  const currentGroupData = NAV_GROUPS.find((g) => g.id === openDesktopGroup);
  const currentSubData =
    currentGroupData?.items.find((sub) => sub.id === activeSubId) || currentGroupData?.items[0];

  return (
    <header ref={navRef} className="sticky top-0 z-40 bg-white border-b border-slate-200">
      <div className="max-w-[1160px] mx-auto px-6 h-16 flex items-center justify-between gap-6">
        {/* Zone 1: Brand Logo + Exact requested wordmark */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="flex items-center gap-2.5 text-base sm:text-[17px] font-bold tracking-tight text-navy-900 whitespace-nowrap shrink-0"
        >
          <img
            src={LOGO_URL}
            alt="UPSC ZONE AI Logo"
            referrerPolicy="no-referrer"
            className="h-9 w-auto object-contain mix-blend-multiply shrink-0"
          />
          <span>Syllabus by UPSC ZONE AI</span>
        </a>

        {/* Zone 2: Desktop Navigation with 3-level cascading dropdown */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-700">
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
              currentPath === '/'
                ? 'text-navy-900 border-navy-700 font-semibold'
                : 'border-transparent hover:text-navy-900'
            }`}
          >
            Home
          </a>

          {NAV_GROUPS.map((group) => {
            const isOpen = openDesktopGroup === group.id;
            const active = isGroupActive(group.id);
            return (
              <div
                key={group.id}
                className="relative"
                onMouseEnter={() => openGroup(group)}
                onMouseLeave={() => setOpenDesktopGroup(null)}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-haspopup="true"
                  onClick={() => (isOpen ? setOpenDesktopGroup(null) : openGroup(group))}
                  className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-5 border-b-2 transition-colors cursor-pointer ${
                    active || isOpen
                      ? 'text-navy-900 border-navy-700 font-semibold'
                      : 'border-transparent hover:text-navy-900'
                  }`}
                >
                  <span>{group.label}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && currentGroupData && currentSubData && (
                  <div className="absolute left-1/2 -translate-x-1/2 top-full pt-0 w-[520px] max-w-[92vw]">
                    <div className="bg-white border border-slate-200 rounded-xl shadow-xl overflow-hidden grid grid-cols-12">
                      {/* Level 2: Submain column */}
                      <div className="col-span-5 bg-slate-50 border-r border-slate-200 py-2">
                        <div className="px-4 py-1.5 text-[11px] font-semibold text-slate-500 uppercase tracking-wide">
                          {currentGroupData.label} Exams
                        </div>
                        {currentGroupData.items.map((sub) => {
                          const selected = sub.id === currentSubData.id;
                          return (
                            <button
                              key={sub.id}
                              type="button"
                              onMouseEnter={() => setActiveSubId(sub.id)}
                              onFocus={() => setActiveSubId(sub.id)}
                              onClick={() => setActiveSubId(sub.id)}
                              className={`w-full px-4 py-2.5 flex items-center justify-between gap-2 text-left text-sm transition-colors cursor-pointer ${
                                selected
                                  ? 'bg-white text-navy-900 font-semibold border-y border-slate-100'
                                  : 'text-slate-700 hover:text-navy-900 hover:bg-slate-100/70'
                              }`}
                            >
                              <span className="whitespace-nowrap">{sub.label}</span>
                              <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
                            </button>
                          );
                        })}
                      </div>

                      {/* Level 3: Sub-submain column */}
                      <div className="col-span-7 p-4 flex flex-col justify-between">
                        <div>
                          <div className="pb-3 border-b border-slate-100">
                            <p className="text-sm font-bold text-navy-900">{currentSubData.label}</p>
                            <p className="text-xs text-slate-500 mt-0.5">{currentSubData.fullName}</p>
                          </div>

                          <div className="mt-3 space-y-1.5">
                            {currentSubData.children.map((child) => {
                              const isCurrent = currentPath === child.path;
                              return (
                                <a
                                  key={child.path}
                                  href={child.path}
                                  onClick={(e) => handleLinkClick(e, child.path)}
                                  className={`block px-3 py-2.5 rounded-lg transition-colors ${
                                    isCurrent
                                      ? 'bg-navy-50 text-navy-900 border border-navy-100'
                                      : 'hover:bg-slate-50 text-slate-800 border border-transparent'
                                  }`}
                                >
                                  <div className="flex items-baseline justify-between gap-2">
                                    <span className="text-sm font-semibold text-navy-900">
                                      {child.label}
                                    </span>
                                    <span className="text-[11px] text-slate-500">
                                      {child.labelHi}
                                    </span>
                                  </div>
                                  {child.subtitle && (
                                    <p className="text-xs text-slate-500 mt-0.5">{child.subtitle}</p>
                                  )}
                                </a>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          <a
            href="/resources"
            onClick={(e) => handleLinkClick(e, '/resources')}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
              currentPath === '/resources'
                ? 'text-navy-900 border-navy-700 font-semibold'
                : 'border-transparent hover:text-navy-900'
            }`}
          >
            Resources
          </a>

          <a
            href="/indias-no-1-ai-personal-mentor-platform"
            onClick={(e) => handleLinkClick(e, '/indias-no-1-ai-personal-mentor-platform')}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
              currentPath === '/indias-no-1-ai-personal-mentor-platform'
                ? 'text-navy-900 border-navy-700 font-semibold'
                : 'border-transparent hover:text-navy-900'
            }`}
          >
            About Us
          </a>
        </nav>

        {/* Zone 3: Search Icon + Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            aria-label="Search syllabus"
            title="Search syllabus (Ctrl+K)"
            onClick={() => {
              setOpenDesktopGroup(null);
              setMobileOpen(false);
              setSearchOpen(true);
            }}
            className="p-2 rounded-lg text-slate-700 hover:text-navy-900 hover:bg-slate-100 transition-colors cursor-pointer shrink-0"
          >
            <Search className="w-4.5 h-4.5" aria-hidden="true" />
          </button>

          <a
            href={UPSCZONE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-block px-4 py-2 text-xs font-semibold text-white bg-navy-700 rounded-lg hover:bg-navy-800 transition-colors whitespace-nowrap shrink-0"
          >
            Test series
          </a>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Nested Accordion Menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white max-h-[80vh] overflow-y-auto px-4 py-4 space-y-2">
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            className={`block px-3 py-2.5 rounded-lg text-sm font-medium ${
              currentPath === '/' ? 'bg-navy-50 text-navy-900 font-semibold' : 'text-slate-700'
            }`}
          >
            Home
          </a>

          {NAV_GROUPS.map((group) => {
            const mainOpen = mobileExpandedMain === group.id;
            return (
              <div key={group.id} className="border-t border-slate-100 pt-2">
                <button
                  type="button"
                  onClick={() => setMobileExpandedMain(mainOpen ? null : group.id)}
                  className="w-full px-3 py-2.5 flex items-center justify-between text-sm font-semibold text-navy-900 cursor-pointer"
                >
                  <span>{group.label}</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${mainOpen ? 'rotate-180' : ''}`}
                    aria-hidden="true"
                  />
                </button>

                {mainOpen && (
                  <div className="pl-3 space-y-1 pb-2">
                    {group.items.map((sub) => {
                      const subOpen = mobileExpandedSub === sub.id;
                      return (
                        <div key={sub.id} className="border border-slate-100 rounded-lg overflow-hidden">
                          <button
                            type="button"
                            onClick={() => setMobileExpandedSub(subOpen ? null : sub.id)}
                            className="w-full px-3 py-2.5 flex items-center justify-between bg-slate-50 text-sm font-medium text-slate-800 cursor-pointer"
                          >
                            <span>{sub.label}</span>
                            <ChevronDown
                              className={`w-3.5 h-3.5 transition-transform ${subOpen ? 'rotate-180' : ''}`}
                              aria-hidden="true"
                            />
                          </button>

                          {subOpen && (
                            <div className="bg-white divide-y divide-slate-100">
                              {sub.children.map((child) => (
                                <a
                                  key={child.path}
                                  href={child.path}
                                  onClick={(e) => handleLinkClick(e, child.path)}
                                  className={`block px-4 py-2.5 text-sm ${
                                    currentPath === child.path
                                      ? 'text-navy-900 font-semibold bg-navy-50'
                                      : 'text-slate-700'
                                  }`}
                                >
                                  {child.label}{' '}
                                  <span className="text-xs text-slate-500">({child.labelHi})</span>
                                </a>
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}

          <div className="border-t border-slate-100 pt-2 space-y-1">
            <a
              href="/resources"
              onClick={(e) => handleLinkClick(e, '/resources')}
              className={`block px-3 py-2.5 rounded-lg text-sm font-medium ${
                currentPath === '/resources'
                  ? 'bg-navy-50 text-navy-900 font-semibold'
                  : 'text-slate-700'
              }`}
            >
              Resources
            </a>
            <a
              href="/indias-no-1-ai-personal-mentor-platform"
              onClick={(e) => handleLinkClick(e, '/indias-no-1-ai-personal-mentor-platform')}
              className={`block px-3 py-2.5 rounded-lg text-sm font-medium ${
                currentPath === '/indias-no-1-ai-personal-mentor-platform'
                  ? 'bg-navy-50 text-navy-900 font-semibold'
                  : 'text-slate-700'
              }`}
            >
              About Us
            </a>
          </div>
        </div>
      )}

      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onNavigate={onNavigate}
      />
    </header>
  );
}
