import React from 'react';

export default function CareerSection() {
  return (
    <section
      id="career"
      className="relative min-h-[70vh] flex flex-col justify-center items-center px-4 sm:px-6 lg:px-8 py-20 bg-[#0a0f1d] border-t border-slate-800"
    >
      <div className="relative z-10 max-w-3xl mx-auto text-center space-y-7">
        {/* Soft Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-slate-700 bg-slate-900 text-slate-300 text-xs font-semibold tracking-wide">
          <svg className="w-3.5 h-3.5 text-blue-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          </svg>
          <span>The Next Crucial Step</span>
        </div>

        {/* Large Headline */}
        <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-[1.15]">
          Your engineering path begins with{' '}
          <span className="text-blue-400">
            an informed sequence.
          </span>
        </h2>

        {/* Short Line */}
        <p className="text-base sm:text-lg text-slate-400 max-w-xl mx-auto leading-relaxed">
          Zero guesswork. Zero outdated forum cutoffs. Build an authentic, mathematically sound JoSAA
          preference sequence in minutes.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-3">
          <a
            href="/generator"
            className="w-full sm:w-auto px-7 py-3.5 rounded-lg text-xs sm:text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 border border-blue-500/40 shadow-xs transition-all duration-150 flex items-center justify-center gap-2 group"
          >
            <span>Start Choice Sequence Builder</span>
            <svg
              className="w-4 h-4 group-hover:translate-x-0.5 transition-transform"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </a>

          <a
            href="/explore"
            className="w-full sm:w-auto px-6 py-3.5 rounded-lg text-xs sm:text-sm font-semibold text-slate-300 hover:text-white bg-slate-900 hover:bg-slate-800 border border-slate-700 transition-all duration-150 flex items-center justify-center gap-2"
          >
            <span>Explore 54 Institutes</span>
          </a>
        </div>
      </div>
    </section>
  );
}
