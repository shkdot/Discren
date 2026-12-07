import React, { useState, useEffect, useCallback, useRef } from 'react';
import { screenPrepSteps, ScreenPrepStep } from '../data/capabilitiesData';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Layers,
  Grid3X3,
  Droplets,
  Sun,
  Sparkles,
  Crosshair,
} from 'lucide-react';

const STEP_ICONS: Record<string, React.ReactNode> = {
  '01': <Layers className="w-4 h-4" />,
  '02': <Grid3X3 className="w-4 h-4" />,
  '03': <Droplets className="w-4 h-4" />,
  '04': <Sun className="w-4 h-4" />,
  '05': <Sparkles className="w-4 h-4" />,
  '06': <Crosshair className="w-4 h-4" />,
};

const STEP_TELEMETRY: Record<string, { label: string; value: string }> = {
  '01': { label: 'Output', value: 'Opaque Black Film' },
  '02': { label: 'Tension', value: '43T – 120T Mesh' },
  '03': { label: 'Room', value: 'Yellow-Light Flat Dry' },
  '04': { label: 'Spectrum', value: 'UV Light Hardening' },
  '05': { label: 'Finish', value: 'Pin-Hole Blocked' },
  '06': { label: 'Tolerance', value: '0.0mm Press Lock' },
};

const StageVisual: React.FC<{ step: string; isAnimating: boolean }> = ({ step, isAnimating }) => {
  return (
    <div
      className={`w-full h-full ${isAnimating ? '' : '[&_*]:![animation-play-state:paused]'}`}
    >
      {(() => {
        switch (step) {
          case '01':
            return (
              <div className="relative w-full h-full flex items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_50%_50%,rgba(227,123,79,0.12),transparent_70%)]">
                {/* Light-table blueprint grid */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 opacity-20"
                  style={{
                    backgroundImage:
                      'linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)',
                    backgroundSize: '22px 22px',
                  }}
                />
                {/* Separated Color Channel Plates */}
                <div className="relative w-64 h-44">
                  <div
                    className="sp-channel-float absolute inset-0 rounded-[14px] border border-[#e37b4f]/70 bg-[#c85d2f]/20 backdrop-blur-[1px] shadow-lg"
                    style={{ '--tx': '-22px', '--ty': '-14px', animationDelay: '0s' } as React.CSSProperties}
                  >
                    <span className="absolute top-2 left-2.5 text-[9px] font-extrabold uppercase tracking-widest text-[#e37b4f]">
                      CH-01 · Terracotta
                    </span>
                  </div>
                  <div
                    className="sp-channel-float absolute inset-0 rounded-[14px] border border-white/35 bg-white/10 backdrop-blur-[1px] shadow-lg"
                    style={{ '--tx': '20px', '--ty': '12px', animationDelay: '0.35s' } as React.CSSProperties}
                  >
                    <span className="absolute bottom-2 right-2.5 text-[9px] font-extrabold uppercase tracking-widest text-white/80">
                      CH-02 · Base White
                    </span>
                  </div>
                  {/* Opaque Black Film Positive Center */}
                  <div className="relative z-10 w-full h-full rounded-[14px] border border-white/30 bg-[#0d0c0b]/95 shadow-2xl flex flex-col items-center justify-center p-4 overflow-hidden">
                    {/* Laser film-print scanline */}
                    <div
                      aria-hidden="true"
                      className="sp-scanline absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#e37b4f] to-transparent shadow-[0_0_12px_#e37b4f]"
                    />
                    <div className="flex items-center justify-between w-full text-[9px] font-bold text-white/55 mb-2.5">
                      <span>⊕ REG A</span>
                      <span className="text-[#e37b4f]/90 tracking-widest">FILM POSITIVE</span>
                      <span>REG B ⊕</span>
                    </div>
                    <div className="w-32 h-16 rounded-lg border border-white/25 bg-black flex items-center justify-center relative">
                      <span className="absolute -top-1 -left-1 w-2 h-2 border-t border-l border-[#e37b4f]" />
                      <span className="absolute -top-1 -right-1 w-2 h-2 border-t border-r border-[#e37b4f]" />
                      <span className="absolute -bottom-1 -left-1 w-2 h-2 border-b border-l border-[#e37b4f]" />
                      <span className="absolute -bottom-1 -right-1 w-2 h-2 border-b border-r border-[#e37b4f]" />
                      <span className="text-[14px] font-black tracking-[0.24em] text-white">DISCREN</span>
                    </div>
                    <span className="mt-2.5 text-[9px] font-extrabold uppercase tracking-[0.18em] text-[#e37b4f]">
                      100% Opaque Black Ink
                    </span>
                  </div>
                </div>
              </div>
            );

          case '02':
            return (
              <div className="relative w-full h-full flex items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.06),transparent_70%)]">
                {/* Aluminum Frame with Metallic Border & Corner Gussets */}
                <div className="relative w-64 h-44 rounded-[16px] border-[9px] border-[#948d83] bg-[#1e1c19] shadow-[inset_0_0_28px_rgba(0,0,0,0.85),0_12px_30px_rgba(0,0,0,0.5)] overflow-hidden flex items-center justify-center">
                  {/* Corner rivets */}
                  <span className="absolute top-1.5 left-1.5 w-1.5 h-1.5 rounded-full bg-white/40 z-20" />
                  <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-white/40 z-20" />
                  <span className="absolute bottom-1.5 left-1.5 w-1.5 h-1.5 rounded-full bg-white/40 z-20" />
                  <span className="absolute bottom-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-white/40 z-20" />

                  {/* Woven Mesh Pattern */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 opacity-65"
                    style={{
                      backgroundImage:
                        'linear-gradient(to right, rgba(244,240,232,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(244,240,232,0.22) 1px, transparent 1px)',
                      backgroundSize: '9px 9px',
                    }}
                  />
                  {/* Degrease Sheen Sweep */}
                  <div
                    aria-hidden="true"
                    className="sp-sheen absolute inset-y-0 w-28 bg-gradient-to-r from-transparent via-white/30 to-transparent pointer-events-none"
                  />
                  <div className="relative z-10 flex flex-col items-center gap-2 rounded-xl bg-[#181715]/92 border border-white/15 px-4 py-3 text-center backdrop-blur-sm shadow-xl">
                    <span className="text-[9.5px] font-extrabold uppercase tracking-[0.18em] text-[#e37b4f]">
                      22 N/cm · Degreased Mesh
                    </span>
                    <div className="flex items-center gap-2 text-[11px] font-bold text-white">
                      <span className="px-2.5 py-0.5 rounded bg-white/10 border border-white/10">43T Puff/HD</span>
                      <span className="text-[#e37b4f]">↔</span>
                      <span className="px-2.5 py-0.5 rounded bg-[#c85d2f]/30 border border-[#e37b4f]/40 text-[#f6b192]">
                        120T Fine
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );

          case '03':
            return (
              <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
                {/* Yellow-light darkroom glow */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(245,158,11,0.2),transparent_68%)]"
                />
                <div className="relative w-64 h-44 rounded-[16px] border-[9px] border-[#6b655e] bg-[#1e1c19] overflow-hidden flex items-center justify-center shadow-2xl">
                  {/* Mesh background */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 opacity-30"
                    style={{
                      backgroundImage:
                        'linear-gradient(to right, rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.15) 1px, transparent 1px)',
                      backgroundSize: '8px 8px',
                    }}
                  />
                  {/* Emulsion Coating Layer */}
                  <div
                    aria-hidden="true"
                    className="sp-emulsion absolute inset-0 bg-gradient-to-t from-[#047857]/80 via-[#10b981]/60 to-[#34d399]/45"
                  />
                  {/* Stainless Scoop Coater Bar */}
                  <div
                    aria-hidden="true"
                    className="sp-scoop absolute inset-x-3 h-3.5 rounded-full bg-gradient-to-r from-[#d4d4d8] via-white to-[#a1a1aa] shadow-[0_8px_18px_rgba(0,0,0,0.75)] z-10 flex items-center justify-center"
                  >
                    <span className="h-1 w-28 bg-[#10b981] rounded-full shadow-[0_0_8px_#34d399]" />
                  </div>
                  <div className="relative z-20 rounded-xl bg-[#181715]/90 border border-amber-400/35 px-4 py-2 text-center shadow-lg">
                    <span className="block text-[9.5px] font-extrabold uppercase tracking-[0.18em] text-amber-300">
                      Yellow-Light Room
                    </span>
                    <span className="block text-[11px] font-bold text-white/90 mt-0.5">
                      Dual-Side Emulsion Coat
                    </span>
                  </div>
                </div>
              </div>
            );

          case '04':
            return (
              <div className="relative w-full h-full flex flex-col items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_50%_20%,rgba(139,92,246,0.22),transparent_70%)]">
                {/* UV Lamp Bank */}
                <div className="relative z-20 w-56 h-4 rounded-full bg-gradient-to-r from-[#7c3aed] via-[#c4b5fd] to-[#7c3aed] shadow-[0_0_32px_rgba(139,92,246,0.95)] flex items-center justify-center border border-white/30">
                  <span className="text-[8.5px] font-black uppercase tracking-[0.22em] text-[#181715]">
                    365nm UV EXPOSURE BANK
                  </span>
                </div>
                {/* Pulsing UV Light Cone */}
                <div
                  aria-hidden="true"
                  className="sp-uv-ray w-60 h-16 bg-gradient-to-b from-[#8b5cf6]/65 via-[#a78bfa]/25 to-transparent"
                  style={{ clipPath: 'polygon(8% 0%, 92% 0%, 100% 100%, 0% 100%)' }}
                />
                {/* Coated Screen + Light-Blocking Film */}
                <div className="relative w-60 h-24 -mt-2 rounded-[14px] border-[6px] border-[#756d63] bg-[#065f46]/90 flex items-center justify-center shadow-[0_12px_30px_rgba(0,0,0,0.6)]">
                  <div className="w-36 h-12 rounded-lg bg-black border border-white/30 flex items-center justify-center shadow-[0_0_16px_rgba(0,0,0,0.85)]">
                    <span className="text-[12px] font-black tracking-[0.2em] text-white">DISCREN</span>
                  </div>
                  <span className="absolute bottom-1.5 right-2.5 text-[8.5px] font-extrabold uppercase tracking-wider text-emerald-200">
                    Emulsion Hardened
                  </span>
                </div>
              </div>
            );

          case '05':
            return (
              <div className="relative w-full h-full flex items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_50%_50%,rgba(16,185,129,0.12),transparent_70%)]">
                <div className="relative w-64 h-44 rounded-[16px] border-[9px] border-[#756d63] bg-[#065f46]/90 overflow-hidden flex items-center justify-center shadow-2xl">
                  {/* Hardened Emulsion Mesh Texture */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 opacity-25"
                    style={{
                      backgroundImage:
                        'linear-gradient(to right, rgba(255,255,255,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.16) 1px, transparent 1px)',
                      backgroundSize: '8px 8px',
                    }}
                  />
                  {/* Moving Water-Rinse Spray Jet */}
                  <div
                    aria-hidden="true"
                    className="sp-nozzle-sweep absolute inset-y-0 w-10 bg-gradient-to-r from-transparent via-sky-300/35 to-transparent z-20 pointer-events-none"
                  />
                  {/* Revealed Open Stencil */}
                  <div className="sp-wash-reveal relative z-10 w-44 h-20 rounded-xl bg-[#f4f0e8] border-2 border-[#e37b4f] flex flex-col items-center justify-center shadow-[inset_0_2px_14px_rgba(0,0,0,0.22),0_0_24px_rgba(244,240,232,0.25)]">
                    <span className="text-[17px] font-black tracking-[0.22em] text-[#181715]">DISCREN</span>
                    <span className="text-[8.5px] font-extrabold uppercase tracking-[0.16em] text-[#c85d2f] mt-0.5">
                      Open Print Stencil
                    </span>
                  </div>
                  <div className="absolute bottom-2 left-3 right-3 flex items-center justify-between text-[9px] font-bold text-emerald-100">
                    <span>Water Rinse Complete</span>
                    <span className="px-2 py-0.5 rounded-full bg-black/55 text-[#e37b4f] border border-[#e37b4f]/30">
                      0 Pin-Holes
                    </span>
                  </div>
                </div>
              </div>
            );

          case '06':
          default:
            return (
              <div className="relative w-full h-full flex items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_50%_50%,rgba(200,93,47,0.15),transparent_70%)]">
                {/* Taped Frame */}
                <div className="relative w-64 h-44 rounded-[16px] border-[9px] border-[#c85d2f] bg-[#1e1c19] shadow-[0_0_0_2px_rgba(227,123,79,0.4),0_14px_34px_rgba(0,0,0,0.55)] overflow-hidden flex items-center justify-center">
                  {/* Inner tape border */}
                  <div className="absolute inset-2 rounded-[8px] border-2 border-dashed border-[#e37b4f]/55 pointer-events-none" />
                  {/* Registration Crosshair */}
                  <div className="relative flex flex-col items-center justify-center">
                    <div className="relative w-20 h-20 flex items-center justify-center">
                      {/* Lock pulse ring */}
                      <div className="sp-lock-ring absolute inset-0 rounded-full border border-[#e37b4f]/70 pointer-events-none" />
                      {/* Target static ring */}
                      <div className="w-16 h-16 rounded-full border border-white/25 flex items-center justify-center">
                        <div className="w-2.5 h-2.5 rounded-full bg-[#e37b4f] shadow-[0_0_10px_#e37b4f]" />
                      </div>
                      {/* Moving lock crosshair */}
                      <div className="sp-reg-lock absolute inset-0 flex items-center justify-center">
                        <div className="w-16 h-16 rounded-full border-2 border-[#e37b4f] flex items-center justify-center">
                          <div className="absolute w-22 h-[1.5px] bg-[#e37b4f]/85" />
                          <div className="absolute h-22 w-[1.5px] bg-[#e37b4f]/85" />
                        </div>
                      </div>
                    </div>
                    <span className="mt-2 rounded-full bg-[#c85d2f] px-3.5 py-0.5 text-[9.5px] font-extrabold uppercase tracking-[0.16em] text-white shadow-md">
                      Press Locked · 0.0mm
                    </span>
                  </div>
                </div>
              </div>
            );
        }
      })()}
    </div>
  );
};

export const ScreenPreparationSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const activeStep: ScreenPrepStep = screenPrepSteps[activeIndex];
  const telemetry = STEP_TELEMETRY[activeStep.step];

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + screenPrepSteps.length) % screenPrepSteps.length);
  }, []);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % screenPrepSteps.length);
  }, []);

  // Track whether Screen Preparation section is in viewport so timer/animation only run when visible
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !isInView ||
      isHovered ||
      isPaused
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % screenPrepSteps.length);
    }, 3500);

    return () => window.clearInterval(timer);
  }, [isInView, isHovered, isPaused, activeIndex]);

  return (
    <section ref={sectionRef} className="py-16 md:py-24 bg-[#f4f0e8] border-t border-[#d9d2c6]">
      <div className="container-custom">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-12">
          <div className="max-w-[660px]">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#c9c0b2] bg-[#fbfaf6] px-3.5 py-1.5 text-[10px] uppercase tracking-[0.16em] font-extrabold text-[#756d63] mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#c85d2f]" />
              02 / Screen Preparation
            </div>
            <h2 className="text-[clamp(30px,4vw,48px)] leading-[1.04] tracking-[-0.05em] font-extrabold text-[#181715]">
              How Every Screen Is Made.
            </h2>
            <p className="mt-3 text-[15px] md:text-[17px] text-[#5f5951] leading-relaxed">
              Before ink touches fabric, each color channel goes through a dedicated six-step screen-making process on our Mumbai studio floor — then finished prints are bonded using our heat press.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-pressed={isPaused}
              className="inline-flex items-center gap-2 rounded-full border border-[#c9c0b2] bg-[#fbfaf6] hover:bg-white px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#181715] transition-colors shadow-sm"
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  isPaused || !isInView
                    ? 'bg-[#8a837a]'
                    : isHovered
                      ? 'bg-[#e37b4f]'
                      : 'bg-[#c85d2f] animate-pulse'
                }`}
              />
              <span>
                {isPaused
                  ? 'Simulation Paused'
                  : !isInView
                    ? 'Waiting for View'
                    : isHovered
                      ? 'Paused on Hover'
                      : 'Live Sequence · 3.5s'}
              </span>
              {isPaused ? (
                <Play className="w-3 h-3 text-[#c85d2f]" />
              ) : (
                <Pause className="w-3 h-3 text-[#756d63]" />
              )}
            </button>

            <div className="text-[12px] font-bold text-[#8a837a] uppercase tracking-wider">
              Step {activeStep.step} of 06
            </div>
          </div>
        </div>

        {/* Interactive Studio Simulator + Step Selector */}
        <div
          className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-stretch"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Left: Animated Darkroom / Print-Table Simulator */}
          <div className="lg:col-span-7 flex">
            <article className="relative w-full min-h-[560px] rounded-[26px] md:rounded-[30px] bg-[#181715] text-white border border-[#2d2a26] shadow-[0_22px_55px_rgba(24,23,21,0.18)] overflow-hidden flex flex-col justify-between">
              {/* Animated Top Progress Bar */}
              <div aria-hidden="true" className="h-[3px] w-full bg-white/10">
                <div
                  key={`sp-bar-${activeStep.step}`}
                  className="h-full bg-[#e37b4f] animate-bar-progress"
                  style={{
                    animationDuration: '3.5s',
                    animationPlayState: !isInView || isHovered || isPaused ? 'paused' : 'running',
                  }}
                />
              </div>

              {/* Console Header */}
              <div className="px-6 pt-5 pb-4 border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-[10px] bg-[#c85d2f]/20 text-[#e37b4f]">
                    {STEP_ICONS[activeStep.step]}
                  </span>
                  <div>
                    <span className="block text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#8a837a]">
                      Stage {activeStep.step} · {activeStep.tag}
                    </span>
                    <span className="block text-[13px] font-extrabold text-white">
                      {telemetry.value}
                    </span>
                  </div>
                </div>

                <span className="rounded-full border border-white/15 bg-white/[0.05] px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#e37b4f]">
                  {telemetry.label}
                </span>
              </div>

              {/* Interactive Animated Visual Stage */}
              <div
                key={`sp-stage-${activeStep.step}`}
                className="relative h-[230px] sm:h-[260px] mx-5 my-5 rounded-[20px] border border-white/10 bg-[#121110] overflow-hidden animate-stage-fade-in"
              >
                <StageVisual step={activeStep.step} isAnimating={isInView && !isHovered && !isPaused} />
              </div>

              {/* Active Step Description & Controls */}
              <div className="px-6 pb-6 pt-1 flex flex-col justify-between gap-5">
                <div key={`sp-copy-${activeStep.step}`} className="stage-rise min-h-[144px] flex flex-col justify-between">
                  <div>
                    <h3 className="text-[22px] sm:text-[26px] leading-[1.12] tracking-[-0.03em] font-extrabold text-white mb-2">
                      {activeStep.title}
                    </h3>
                    <p className="text-[14px] sm:text-[15px] text-[#c2bcaf] leading-relaxed">
                      {activeStep.desc}
                    </p>
                  </div>
                  <div className="mt-4 self-start inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-[12px] font-bold text-[#e37b4f]">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    <span>{activeStep.note}</span>
                  </div>
                </div>

                {/* Step Navigation Bar */}
                <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous screen preparation step"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] hover:bg-white/[0.12] text-white transition-colors"
                    >
                      <ChevronLeft className="w-4 h-4 text-[#e37b4f]" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next screen preparation step"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] hover:bg-white/[0.12] text-white transition-colors"
                    >
                      <ChevronRight className="w-4 h-4 text-[#e37b4f]" />
                    </button>
                  </div>

                  {/* Step Dots */}
                  <div className="flex items-center gap-1.5" role="tablist" aria-label="Screen preparation steps">
                    {screenPrepSteps.map((item, idx) => {
                      const active = idx === activeIndex;
                      return (
                        <button
                          key={item.step}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          aria-label={`Step ${item.step}: ${item.title}`}
                          onClick={() => setActiveIndex(idx)}
                          className={`h-2 rounded-full transition-all duration-300 ${
                            active ? 'w-7 bg-[#e37b4f]' : 'w-2 bg-white/25 hover:bg-white/50'
                          }`}
                        />
                      );
                    })}
                  </div>
                </div>
              </div>
            </article>
          </div>

          {/* Right: Interactive 6-Step Sequence Selector */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-2.5">
            {screenPrepSteps.map((item, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`group w-full text-left rounded-[18px] p-4 border transition-all duration-200 flex items-start gap-3.5 ${
                    active
                      ? 'bg-[#fbfaf6] border-[#c85d2f] shadow-[0_12px_28px_rgba(200,93,47,0.12)] ring-1 ring-[#c85d2f]/25 lg:-translate-x-1'
                      : 'bg-[#fbfaf6]/70 border-[#d9d2c6] hover:bg-[#fbfaf6] hover:border-[#b8afa3]'
                  }`}
                >
                  <span
                    className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[11px] text-[12px] font-extrabold tracking-wider transition-colors ${
                      active
                        ? 'bg-[#c85d2f] text-white'
                        : 'bg-[#e7dfd2] text-[#756d63] group-hover:bg-[#181715] group-hover:text-[#e37b4f]'
                    }`}
                  >
                    {item.step}
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-[14.5px] font-extrabold tracking-[-0.02em] text-[#181715] truncate">
                        {item.title}
                      </span>
                      <span
                        className={`shrink-0 rounded-full px-2.5 py-0.5 text-[9.5px] font-extrabold uppercase tracking-wider ${
                          active
                            ? 'bg-[#c85d2f]/12 text-[#c85d2f]'
                            : 'bg-[#ece5d8] text-[#756d63]'
                        }`}
                      >
                        {item.tag}
                      </span>
                    </div>
                    <p className="text-[12.5px] text-[#5f5951] leading-snug line-clamp-2">
                      {item.desc}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
