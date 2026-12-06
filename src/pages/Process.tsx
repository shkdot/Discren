import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { SEO } from '../components/SEO';
import { CTASection } from '../components/CTASection';
import { processData } from '../data/processData';
import { Button } from '../components/Button';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Factory,
  FlaskConical,
  Layers,
  MessageSquare,
  Search,
  Truck,
} from 'lucide-react';

const stageIcons = {
  '01': MessageSquare,
  '02': Search,
  '03': Layers,
  '04': FlaskConical,
  '05': Factory,
  '06': CheckCircle2,
  '07': Truck,
} as const;

/** Established figures, kept consistent with the homepage. */
const workflowStats = [
  { value: '07', label: 'Structured stages' },
  { value: '~50+', label: 'Starting MOQ' },
  { value: '1,000+', label: 'Bulk capacity' },
  { value: '2–4 wks', label: 'Normal turnaround' },
];

export const Process: React.FC = () => {
  const [heroMounted, setHeroMounted] = useState(false);
  const [workflowVisible, setWorkflowVisible] = useState(false);
  const [workflowPaused, setWorkflowPaused] = useState(false);
  const [checklistVisible, setChecklistVisible] = useState(false);
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const [checkedTasks, setCheckedTasks] = useState<Record<string, boolean>>({});
  const workflowRef = useRef<HTMLDivElement>(null);
  const checklistRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const raf = requestAnimationFrame(() => setHeroMounted(true));
    return () => cancelAnimationFrame(raf);
  }, []);

  // Auto-advance workflow stages every 3 seconds when visible and not hovered
  useEffect(() => {
    if (!workflowVisible || workflowPaused) return;
    const timer = window.setInterval(() => {
      setActiveStageIdx((prev) => (prev + 1) % processData.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, [workflowVisible, workflowPaused]);

  // Auto-tick checklist items every 2 seconds once Section 3 is visible
  useEffect(() => {
    if (!checklistVisible) return;
    const timer = window.setInterval(() => {
      setCheckedTasks((prev) => {
        const nextStep = processData.find((step) => !prev[step.num]);
        if (!nextStep) {
          window.clearInterval(timer);
          return prev;
        }
        return { ...prev, [nextStep.num]: true };
      });
    }, 2000);
    return () => window.clearInterval(timer);
  }, [checklistVisible]);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') {
      setWorkflowVisible(true);
      setChecklistVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          if (entry.target === workflowRef.current) setWorkflowVisible(true);
          if (entry.target === checklistRef.current) setChecklistVisible(true);
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    if (workflowRef.current) observer.observe(workflowRef.current);
    if (checklistRef.current) observer.observe(checklistRef.current);

    return () => observer.disconnect();
  }, []);

  const activeStage = processData[activeStageIdx];
  const ActiveStageIcon = stageIcons[activeStage.num as keyof typeof stageIcons];

  const checkedCount = Object.values(checkedTasks).filter(Boolean).length;

  const toggleTask = (num: string) => {
    setCheckedTasks((prev) => ({ ...prev, [num]: !prev[num] }));
  };
  const processSchema = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'DISCREN 7-Stage B2B Apparel Printing Workflow',
    description: 'The step-by-step production workflow used by DISCREN to execute apparel printing job-work for fashion labels and garment businesses in Mumbai.',
    step: processData.map((stage, idx) => ({
      '@type': 'HowToStep',
      position: idx + 1,
      name: stage.title,
      text: stage.summary,
      itemListElement: [
        {
          '@type': 'HowToDirection',
          text: `Client provides: ${stage.youProvide}`,
        },
        {
          '@type': 'HowToDirection',
          text: `DISCREN handles: ${stage.weHandle}`,
        },
      ],
    })),
  };

  return (
    <>
      <SEO
        title="7-Stage Apparel Printing Production Process — DISCREN Mumbai"
        description="From artwork review and technique selection to sampling, press setup, bulk printing, curing, and quality dispatch. Discover the DISCREN 7-step production workflow in Mumbai."
        keywords="apparel printing process Mumbai, screen printing workflow, garment job work stages, fabric sampling process, bulk t-shirt printing steps, DISCREN production pipeline"
        schema={processSchema}
      />

      {/* ─────────────────────────────────────────────────────────────────────────────
          SECTION 01 / PRODUCTION WORKFLOW HERO — Zero-Image Typographic Split
      ───────────────────────────────────────────────────────────────────────────── */}
      <section className="relative pt-24 pb-10 md:pt-28 md:pb-12 bg-[#f4f0e8] border-b border-[#d9d2c6]">
        <div className="container-custom">
          {/* Top Hairline Meta Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-6 border-b border-[#d9d2c6] text-[10px] uppercase tracking-[0.18em] font-extrabold text-[#756d63]">
            <span className="inline-flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#c85d2f]" />
              <span>00 / Production Workflow · Jogeshwari West, Mumbai</span>
            </span>
            <span className="text-[#181715]">7-Stage Pipeline · Job-Work Ready</span>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            {/* Left: Editorial Display Typography & Actions */}
            <div
              className={`lg:col-span-7 transition-all duration-500 ease-out motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 ${
                heroMounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
              }`}
            >
              <h1 className="text-[clamp(38px,5.2vw,66px)] leading-[0.96] tracking-[-0.055em] font-extrabold text-[#181715] mb-4">
                From Artwork
                <span className="block text-[#c85d2f]">to Bulk Dispatch.</span>
              </h1>

              <p className="max-w-[560px] text-[15px] md:text-[16.5px] leading-relaxed text-[#514d47] mb-6">
                Good printing starts before the first garment hits the press. Our seven-stage workflow guarantees color accuracy, ink-fabric compatibility, and predictable B2B turnaround.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#workflow-stages"
                  className="inline-flex items-center gap-2 rounded-full bg-[#181715] hover:bg-[#c85d2f] text-white px-5 py-2.5 text-[12.5px] font-extrabold transition-colors shadow-sm"
                >
                  <span>Explore 7 Stages</span>
                  <ArrowDown className="w-3.5 h-3.5" />
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-[#c9c0b2] bg-[#fbfaf6] hover:border-[#181715] text-[#181715] px-5 py-2.5 text-[12.5px] font-extrabold transition-colors"
                >
                  <span>Start Stage 01</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#c85d2f]" />
                </Link>
              </div>
            </div>

            {/* Right: Zero-Image Pipeline Parameters Card */}
            <div
              style={{ transitionDelay: heroMounted ? '90ms' : '0ms' }}
              className={`lg:col-span-5 transition-all duration-500 ease-out motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 ${
                heroMounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
              }`}
            >
              <div className="rounded-[20px] bg-[#fbfaf6] border border-[#d9d2c6] overflow-hidden shadow-xs">
                <div className="px-5 py-3 border-b border-[#d9d2c6] flex items-center justify-between text-[10px] uppercase tracking-[0.16em] font-extrabold text-[#756d63]">
                  <span>Workflow Parameters</span>
                  <span className="text-[#c85d2f]">Floor Calibrated</span>
                </div>

                <dl className="grid grid-cols-2 divide-x divide-y divide-[#e2dbd0]">
                  {workflowStats.map((stat) => (
                    <div key={stat.label} className="px-5 py-4">
                      <dt className="sr-only">{stat.label}</dt>
                      <dd>
                        <span className="block text-[26px] md:text-[30px] leading-none tracking-[-0.05em] font-extrabold text-[#181715] tabular-nums">
                          {stat.value}
                        </span>
                        <span className="block mt-1.5 text-[10.5px] uppercase tracking-[0.1em] font-bold text-[#6e6a63]">
                          {stat.label}
                        </span>
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="px-5 py-2.5 bg-[#f4f0e8]/70 border-t border-[#d9d2c6] flex flex-wrap items-center justify-between gap-2 text-[10.5px] font-bold text-[#555047]">
                  <span>Artwork Check</span>
                  <span>·</span>
                  <span>Strike-Off</span>
                  <span>·</span>
                  <span>160°C Cure</span>
                  <span>·</span>
                  <span>QC Dispatch</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────────────────
          SECTION 02 / THE WORKFLOW — Interactive 7-Stage Production Cockpit
      ───────────────────────────────────────────────────────────────────────────── */}
      <section id="workflow-stages" className="relative py-10 md:py-14 bg-[#141312] text-white border-b border-[#242220] scroll-mt-16 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 w-[400px] h-[400px] rounded-full bg-[radial-gradient(circle_at_center,rgba(200,93,47,0.08),transparent_70%)]"
        />

        <div className="container-custom relative z-10">
          {/* Header Row */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 pb-4 border-b border-white/10">
            <div className="max-w-[640px]">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#c85d2f]/30 bg-[#c85d2f]/10 px-3 py-1 text-[9.5px] uppercase tracking-[0.18em] font-extrabold text-[#e37b4f] mb-2">
                <span>01 / The Workflow · 7 Calibrated Stages</span>
              </div>
              <h2 className="text-[clamp(24px,3.2vw,38px)] leading-[1.05] tracking-[-0.04em] font-extrabold text-white mb-1.5">
                Seven Stages, No Guesswork.
              </h2>
              <p className="text-[13.5px] md:text-[14.5px] text-[#b5af9f] leading-relaxed">
                Select any stage to inspect what you provide and what our Mumbai production floor executes.
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setActiveStageIdx((prev) => Math.max(0, prev - 1))}
                disabled={activeStageIdx === 0}
                aria-label="Previous stage"
                className="w-9 h-9 rounded-full border border-white/15 bg-white/[0.04] hover:border-white/40 disabled:opacity-35 disabled:cursor-not-allowed flex items-center justify-center transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <span className="rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-[11.5px] font-extrabold tracking-wider tabular-nums">
                Stage {activeStage.num} / 07
              </span>
              <button
                type="button"
                onClick={() => setActiveStageIdx((prev) => Math.min(processData.length - 1, prev + 1))}
                disabled={activeStageIdx === processData.length - 1}
                aria-label="Next stage"
                className="w-9 h-9 rounded-full border border-white/15 bg-white/[0.04] hover:border-[#e37b4f] hover:bg-[#c85d2f] disabled:opacity-35 disabled:cursor-not-allowed flex items-center justify-center transition-colors cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* 2-Column Interactive Stage Workbench */}
          <div
            ref={workflowRef}
            onMouseEnter={() => setWorkflowPaused(true)}
            onMouseLeave={() => setWorkflowPaused(false)}
            className={`grid lg:grid-cols-12 gap-5 items-stretch transition-all duration-600 ease-out motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 ${
              workflowVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            {/* Left: 7-Stage Selector Rail */}
            <div className="lg:col-span-5 flex flex-col gap-1.5">
              {processData.map((stage, idx) => {
                const Icon = stageIcons[stage.num as keyof typeof stageIcons];
                const isActive = idx === activeStageIdx;

                return (
                  <button
                    key={stage.num}
                    type="button"
                    onClick={() => setActiveStageIdx(idx)}
                    aria-pressed={isActive}
                    className={`w-full text-left rounded-[14px] px-3.5 py-2.5 border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                      isActive
                        ? 'bg-[#c85d2f]/15 border-[#e37b4f] shadow-[0_0_20px_rgba(200,93,47,0.16)]'
                        : 'bg-[#1b1917] border-white/10 hover:border-white/25 hover:bg-[#221f1c]'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`w-8 h-8 rounded-[10px] flex items-center justify-center shrink-0 border ${
                          isActive
                            ? 'bg-[#c85d2f] border-[#e37b4f] text-white'
                            : 'bg-white/[0.04] border-white/10 text-[#a9a49b]'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </span>
                      <div className="min-w-0">
                        <span
                          className={`block text-[9.5px] font-extrabold uppercase tracking-[0.14em] ${
                            isActive ? 'text-[#e37b4f]' : 'text-[#8a837a]'
                          }`}
                        >
                          Stage {stage.num}
                        </span>
                        <span className="block text-[13.5px] font-extrabold text-white truncate">
                          {stage.title}
                        </span>
                      </div>
                    </div>

                    <ArrowRight
                      className={`w-3.5 h-3.5 shrink-0 transition-transform ${
                        isActive ? 'text-[#e37b4f] translate-x-0.5' : 'text-[#6e6a63]'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Right: Active Stage Detail Dossier */}
            <div className="lg:col-span-7 rounded-[22px] bg-[#1b1917] border border-white/10 p-5 md:p-7 flex flex-col justify-between">
              <div key={activeStage.num} className="animate-stage-fade-in">
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#c85d2f]/15 border border-[#c85d2f]/35 px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#e37b4f]">
                    <ActiveStageIcon className="w-3.5 h-3.5" />
                    <span>Stage {activeStage.num} Protocol</span>
                  </span>
                  <span className="text-[11px] font-bold text-[#8a837a]">
                    Step {activeStageIdx + 1} of {processData.length}
                  </span>
                </div>

                <h3 className="text-[clamp(22px,2.8vw,30px)] font-extrabold tracking-[-0.03em] text-white leading-tight mb-2">
                  {activeStage.title}
                </h3>

                <p className="text-[14px] font-semibold text-[#e37b4f] mb-2.5">
                  {activeStage.shortDesc}
                </p>

                <p className="text-[13.5px] md:text-[14px] text-[#c2bcaf] leading-relaxed mb-5">
                  {activeStage.detailDesc}
                </p>

                {/* Responsibility Split */}
                <div className="grid sm:grid-cols-2 gap-3.5">
                  <div className="rounded-[16px] bg-white/[0.04] border border-white/10 p-4">
                    <span className="block text-[9.5px] uppercase tracking-[0.15em] font-extrabold text-[#a9a49b] mb-1.5">
                      What You Provide
                    </span>
                    <p className="text-[12.5px] text-white leading-relaxed">
                      {activeStage.clientTask}
                    </p>
                  </div>

                  <div className="rounded-[16px] bg-[#c85d2f]/10 border border-[#e37b4f]/30 p-4">
                    <span className="block text-[9.5px] uppercase tracking-[0.15em] font-extrabold text-[#e37b4f] mb-1.5">
                      What DISCREN Handles
                    </span>
                    <p className="text-[12.5px] text-white leading-relaxed">
                      {activeStage.discrenTask}
                    </p>
                  </div>
                </div>
              </div>

              {/* Progress Bar & Next Step */}
              <div className="mt-6 pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-1.5 flex-1 max-w-[260px]">
                  {processData.map((s, i) => (
                    <button
                      key={s.num}
                      type="button"
                      onClick={() => setActiveStageIdx(i)}
                      aria-label={`Jump to stage ${s.num}`}
                      className={`h-1.5 flex-1 rounded-full transition-all cursor-pointer ${
                        i <= activeStageIdx ? 'bg-[#e37b4f]' : 'bg-white/15 hover:bg-white/30'
                      }`}
                    />
                  ))}
                </div>

                {activeStageIdx < processData.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => setActiveStageIdx(activeStageIdx + 1)}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-white text-[#181715] hover:bg-[#e37b4f] hover:text-white px-4 py-2 text-[12px] font-extrabold transition-colors cursor-pointer"
                  >
                    <span>Next: Stage {processData[activeStageIdx + 1].num}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#c85d2f] hover:bg-[#e37b4f] text-white px-4 py-2 text-[12px] font-extrabold transition-colors"
                  >
                    <span>Start Stage 01 Now</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────────────────
          SECTION 03 / CLIENT CHECKLIST — Interactive Pre-Production Readiness Grid
      ───────────────────────────────────────────────────────────────────────────── */}
      <section className="py-10 md:py-14 bg-[#f4f0e8] border-b border-[#d9d2c6]">
        <div className="container-custom">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Column: Summary, Readiness Meter & CTA */}
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#d9d2c6] bg-[#fbfaf6] px-3 py-1 text-[9.5px] uppercase tracking-[0.18em] font-extrabold text-[#756d63] mb-2.5">
                <span>02 / What We Need From You</span>
              </div>

              <h2 className="text-[clamp(24px,3.2vw,38px)] leading-[1.06] tracking-[-0.04em] font-extrabold text-[#181715] mb-3">
                A Simple Checklist Before Production Starts.
              </h2>

              <p className="text-[14px] md:text-[15px] text-[#555047] leading-relaxed mb-5">
                Tick through the inputs below before sending your inquiry — having these ready speeds up artwork review, reduces sampling rounds, and locks accurate B2B pricing.
              </p>

              {/* Interactive Readiness Progress Card */}
              <div
                className={`rounded-[18px] border p-4 mb-5 shadow-xs transition-colors duration-500 ${
                  checkedCount === processData.length
                    ? 'bg-[#2b7258]/10 border-[#2b7258]/40'
                    : 'bg-[#fbfaf6] border-[#d9d2c6]'
                }`}
              >
                <div className="flex items-center justify-between text-[11px] font-extrabold uppercase tracking-wider mb-2">
                  <span className={checkedCount === processData.length ? 'text-[#2b7258]' : 'text-[#756d63]'}>
                    Order Readiness
                  </span>
                  <span
                    className={`tabular-nums ${
                      checkedCount === processData.length ? 'text-[#2b7258]' : 'text-[#c85d2f]'
                    }`}
                  >
                    {String(checkedCount).padStart(2, '0')} / {String(processData.length).padStart(2, '0')} Ready
                  </span>
                </div>
                <div className="h-2 rounded-full bg-[#e7dfd2] overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ease-out ${
                      checkedCount === processData.length ? 'bg-[#2b7258]' : 'bg-[#c85d2f]'
                    }`}
                    style={{ width: `${(checkedCount / processData.length) * 100}%` }}
                  />
                </div>

                {checkedCount === processData.length && (
                  <div className="mt-3 pt-2.5 border-t border-[#2b7258]/20 flex items-center gap-2 text-[12px] font-extrabold text-[#2b7258] animate-stage-fade-in">
                    <CheckCircle2 className="w-4 h-4 shrink-0 animate-bounce motion-reduce:animate-none" />
                    <span>All 7 inputs checked — you&apos;re ready to start production!</span>
                  </div>
                )}
              </div>

              <Button to="/contact" variant="primary" className="gap-2 w-full sm:w-auto justify-center">
                <span>Start Stage 01 — Share Requirement</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>

            {/* Right Column: Balanced 2×4 Interactive Checklist Grid */}
            <div ref={checklistRef} className="lg:col-span-7 grid sm:grid-cols-2 gap-2.5">
              {processData.map((step, idx) => {
                const isDone = Boolean(checkedTasks[step.num]);
                return (
                  <button
                    key={step.num}
                    type="button"
                    onClick={() => toggleTask(step.num)}
                    aria-pressed={isDone}
                    style={{ transitionDelay: checklistVisible ? `${idx * 40}ms` : '0ms' }}
                    className={`text-left rounded-[16px] p-4 border transition-all duration-500 ease-out cursor-pointer flex items-start gap-3 active:scale-[0.99] motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 ${
                      checklistVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
                    } ${
                      isDone
                        ? 'bg-white border-[#c85d2f] shadow-sm'
                        : 'bg-[#fbfaf6] border-[#d9d2c6] hover:border-[#181715]'
                    }`}
                  >
                    <span
                      className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 border transition-colors ${
                        isDone
                          ? 'bg-[#c85d2f] border-[#c85d2f] text-white'
                          : 'bg-white border-[#c9c0b2] text-transparent'
                      }`}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    </span>

                    <div className="min-w-0">
                      <span className="block text-[9.5px] uppercase tracking-[0.14em] font-extrabold text-[#c85d2f] mb-0.5">
                        Stage {step.num} · {step.title}
                      </span>
                      <p
                        className={`text-[12.5px] leading-snug ${
                          isDone ? 'text-[#181715] font-semibold' : 'text-[#555047]'
                        }`}
                      >
                        {step.clientTask}
                      </p>
                    </div>
                  </button>
                );
              })}

              {/* 8th Slot: Artwork Format Spec Card (Completes 2×4 Grid) */}
              <Link
                to="/faq"
                style={{ transitionDelay: checklistVisible ? `${processData.length * 40}ms` : '0ms' }}
                className={`rounded-[16px] p-4 border border-dashed border-[#c9c0b2] bg-[#e7dfd2]/50 hover:bg-[#fbfaf6] hover:border-[#181715] transition-all duration-500 ease-out flex flex-col justify-between motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 ${
                  checklistVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
                }`}
              >
                <div>
                  <span className="block text-[9.5px] uppercase tracking-[0.14em] font-extrabold text-[#756d63] mb-0.5">
                    File Prep Standard
                  </span>
                  <p className="text-[12.5px] font-bold text-[#181715] leading-snug">
                    Vector AI, EPS, or PDF preferred; Pantone Solid Coated codes ensure exact shade matching.
                  </p>
                </div>
                <span className="mt-2 inline-flex items-center gap-1.5 text-[11px] font-extrabold text-[#c85d2f]">
                  <span>View Artwork FAQs</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
};
