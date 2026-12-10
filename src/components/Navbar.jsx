import React, { useState, useEffect } from 'react';

export default function Navbar({ onJumpToFeature, activeFeatureIndex = 0 }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const features = [
    { label: 'Counselling', num: '01' },
    { label: 'Colleges', num: '02' },
    { label: 'Branches', num: '03' },
    { label: 'Placements', num: '04' },
    { label: 'NIRF', num: '05' }
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-200 ${
        scrolled
          ? 'bg-[#0a0f1d]/95 backdrop-blur-md border-b border-slate-800 py-3 shadow-md'
          : 'bg-transparent py-4 border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand */}
          <a
            href="/"
            className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-lg p-1"
            aria-label="PreJOSAA Homepage"
          >
            <div className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-700 flex items-center justify-center text-white">
              <svg
                className="w-4 h-4 text-slate-200"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
              >
                <circle cx="12" cy="12" r="10" />
                <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="font-bold tracking-tight text-base text-white leading-none">
                PreJOSAA
              </span>
              <span className="text-[9px] font-mono tracking-wider uppercase text-slate-400 mt-0.5">
                Counselling Intelligence
              </span>
            </div>
          </a>

          {/* Desktop Feature Scrub Links */}
          <nav
            aria-label="Feature navigation"
            className="hidden md:flex items-center gap-1 bg-slate-900/90 border border-slate-800 rounded-lg p-1"
          >
            {features.map((feat, idx) => {
              const isActive = activeFeatureIndex === idx;
              return (
                <button
                  key={feat.num}
                  onClick={() => onJumpToFeature(idx)}
                  className={`relative px-3 py-1.5 rounded-md text-xs font-medium tracking-tight transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                    isActive
                      ? 'text-white font-semibold bg-slate-800 shadow-xs'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                  }`}
                  aria-label={`Jump to ${feat.label}`}
                >
                  <span className="text-[10px] font-mono text-slate-400 mr-1.5">
                    {feat.num}
                  </span>
                  {feat.label}
                </button>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2.5">
            <a
              href="/explore"
              className="hidden lg:inline-flex items-center text-xs font-semibold text-slate-300 hover:text-white px-3 py-2 transition-colors rounded-lg"
            >
              Explore Institutes
            </a>

            <a
              href="/generator"
              className="px-4 py-2 rounded-lg text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 border border-blue-500/40 shadow-xs transition-all duration-150 flex items-center gap-1.5"
            >
              <span>Create List</span>
              <svg
                className="w-3.5 h-3.5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </a>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors focus:outline-none"
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle Navigation Menu"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                {mobileMenuOpen ? (
                  <path d="M18 6L6 18M6 6l12 12" />
                ) : (
                  <path d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0a0f1d] border-b border-slate-800 px-5 py-4 space-y-3">
          <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider mb-1">
            Navigation Sections
          </div>
          <div className="grid grid-cols-1 gap-1">
            {features.map((feat, idx) => (
              <button
                key={feat.num}
                onClick={() => {
                  setMobileMenuOpen(false);
                  onJumpToFeature(idx);
                }}
                className="flex items-center justify-between p-2.5 rounded-lg text-left text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800/80 transition-colors"
              >
                <span>{feat.label}</span>
                <span className="font-mono text-xs text-slate-400">{feat.num}</span>
              </button>
            ))}
          </div>
          <div className="pt-3 border-t border-slate-800 flex gap-2">
            <a
              href="/explore"
              className="flex-1 py-2 text-center text-xs font-semibold rounded-lg border border-slate-700 text-slate-300 hover:text-white"
            >
              Colleges
            </a>
            <a
              href="/generator"
              className="flex-1 py-2 text-center text-xs font-bold rounded-lg bg-blue-600 text-white"
            >
              Generator
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
