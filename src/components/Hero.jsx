import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

export default function Hero({ onStartScroll }) {
  const heroRef = useRef(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.from('.hero-badge', {
        opacity: 0,
        y: -14,
        duration: 0.7,
        delay: 0.15
      })
        .from(
          '.hero-title-word',
          {
            opacity: 0,
            y: 32,
            duration: 0.8,
            stagger: 0.06,
            ease: 'expo.out'
          },
          '-=0.4'
        )
        .from(
          '.hero-subcopy',
          {
            opacity: 0,
            y: 16,
            duration: 0.6
          },
          '-=0.4'
        )
        .from(
          '.hero-actions',
          {
            opacity: 0,
            scale: 0.96,
            duration: 0.5
          },
          '-=0.3'
        )
        .from(
          '.hero-stat-pill',
          {
            opacity: 0,
            y: 12,
            stagger: 0.08,
            duration: 0.5
          },
          '-=0.3'
        )
        .from(
          '.scroll-cue',
          {
            opacity: 0,
            y: 10,
            duration: 0.7
          },
          '-=0.2'
        );
    },
    { scope: heroRef }
  );

  return (
    <section
      ref={heroRef}
      className="relative min-h-[90svh] flex flex-col justify-between items-center pt-28 pb-10 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#0a0f1d]"
    >
      {/* Background architectural grid & subtle depth */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255, 255, 255, 0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.4) 1px, transparent 1px)',
            backgroundSize: '40px 40px'
          }}
        />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-blue-900/10 rounded-full blur-[100px] -z-10" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-4xl mx-auto text-center my-auto">
        {/* Editorial Pill Badge */}
        <div className="hero-badge inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-slate-700 bg-slate-900/80 text-slate-300 text-xs font-semibold tracking-wide mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
          <span className="font-mono text-[11px] text-slate-200">JoSAA 2025 Architecture</span>
          <span className="text-slate-600">|</span>
          <span className="text-slate-400">Verified Counselling Intelligence</span>
        </div>

        {/* Headline with Clean Sans Serif Typography */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white leading-[1.08] mb-6">
          <span className="hero-title-word inline-block">Calibrate</span>{' '}
          <span className="hero-title-word inline-block">your</span>{' '}
          <span className="hero-title-word inline-block text-blue-400">
            JoSAA choices
          </span>{' '}
          <br className="hidden sm:inline" />
          <span className="hero-title-word inline-block">with</span>{' '}
          <span className="hero-title-word inline-block text-slate-100">
            mathematical
          </span>{' '}
          <span className="hero-title-word inline-block text-slate-300">
            precision.
          </span>
        </h1>

        {/* Subcopy */}
        <p className="hero-subcopy text-base sm:text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed font-normal mb-9">
          Convert official Round 5 closing ranks, NIRF credentials, and branch preferences into an
          optimized preference list tailored to your JEE rank and eligibility category.
        </p>

        {/* CTAs */}
        <div className="hero-actions flex flex-col sm:flex-row items-center justify-center gap-3.5 mb-12">
          <a
            href="/generator"
            className="w-full sm:w-auto px-7 py-3.5 rounded-lg text-xs sm:text-sm font-bold tracking-tight text-white bg-blue-600 hover:bg-blue-700 border border-blue-500/40 shadow-sm transition-all duration-150 active:scale-[0.99] flex items-center justify-center gap-2 group"
          >
            <span>Start Choice Generator</span>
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
            className="w-full sm:w-auto px-6 py-3.5 rounded-lg text-xs sm:text-sm font-semibold text-slate-300 hover:text-white bg-slate-900/90 hover:bg-slate-800 border border-slate-700 transition-all duration-150 flex items-center justify-center gap-2"
          >
            <svg className="w-4 h-4 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <span>Explore 54 Institutes</span>
          </a>
        </div>

        {/* Stat badges */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 max-w-3xl mx-auto">
          {[
            { label: 'Institutes', val: '23 IITs + 31 NITs' },
            { label: 'Cutoff Archive', val: 'Official JoSAA 2024' },
            { label: 'Academic Programs', val: '694 Branches' },
            { label: 'Risk Modeling', val: 'Safe • Moderate • Ambitious' }
          ].map((stat, idx) => (
            <div
              key={idx}
              className="hero-stat-pill inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-slate-900/80 border border-slate-800 text-xs"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-slate-500" />
              <span className="text-slate-400 font-medium">{stat.label}:</span>
              <span className="font-semibold text-slate-200">{stat.val}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Animated Scroll Cue */}
      <div className="scroll-cue relative z-10 pt-6 flex flex-col items-center">
        <button
          onClick={onStartScroll}
          className="group flex flex-col items-center gap-2 text-slate-500 hover:text-slate-300 transition-colors focus:outline-none"
          aria-label="Scroll down to explore features"
        >
          <span className="text-[10px] font-mono tracking-wider uppercase text-slate-500 group-hover:text-slate-300 transition-colors">
            Explore Capabilities
          </span>
          <div className="w-5 h-8 rounded-full border border-slate-700 group-hover:border-slate-500 transition-colors flex justify-center p-1">
            <div className="w-1 h-2 bg-slate-400 rounded-full animate-bounce" />
          </div>
        </button>
      </div>
    </section>
  );
}
