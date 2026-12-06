import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight, Check, Maximize2 } from 'lucide-react';
import { SEO } from '../components/SEO';
import { WorkLightbox } from '../components/WorkLightbox';
import { CTASection } from '../components/CTASection';
import { workData, WorkItem } from '../data/workData';

export const Work: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedWork, setSelectedWork] = useState<WorkItem | null>(null);
  const [visibleCards, setVisibleCards] = useState<Record<number, boolean>>({});
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') {
      const all: Record<number, boolean> = {};
      workData.forEach((_, i) => {
        all[i] = true;
      });
      setVisibleCards(all);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number((entry.target as HTMLElement).dataset.cardIdx);
            if (!Number.isNaN(idx)) {
              setVisibleCards((prev) => (prev[idx] ? prev : { ...prev, [idx]: true }));
              observer.unobserve(entry.target);
            }
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -30px 0px' }
    );

    cardRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const categories = ['All', ...Array.from(new Set(workData.map((w) => w.category)))];

  const filteredWork = activeCategory === 'All'
    ? workData
    : workData.filter((item) => item.category === activeCategory);

  /** Technique legend, derived from the portfolio data itself. */
  const techniqueSummary = Array.from(new Set(workData.map((w) => w.category))).map((cat, idx) => {
    const items = workData.filter((w) => w.category === cat);
    const sample = items[0];
    return {
      index: String(idx + 1).padStart(2, '0'),
      name: cat,
      count: items.length,
      image: sample?.image,
      technique: sample?.technique,
      fabric: sample?.fabric,
      inkType: sample?.details.inkType,
      finish: sample?.details.finish,
    };
  });

  const handleSelectTechnique = (category: string) => {
    setActiveCategory(category);
    const galleryEl = document.getElementById('work-gallery');
    if (galleryEl) {
      galleryEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const uniqueFabrics = new Set(workData.map((w) => w.fabric)).size;

  const stats = [
    { value: String(workData.length).padStart(2, '0'), label: 'Production runs' },
    { value: String(categories.length - 1).padStart(2, '0'), label: 'Techniques' },
    { value: String(uniqueFabrics).padStart(2, '0'), label: 'Fabric bases' },
    { value: '1,000+', label: 'Unit capacity' },
  ];

  const workSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'DISCREN Apparel Printing Portfolio & Production Gallery',
    description: 'Visual portfolio of B2B garment printing projects executed in Jogeshwari West, Mumbai.',
    hasPart: workData.map((item) => ({
      '@type': 'CreativeWork',
      name: item.title,
      description: item.description,
      genre: item.category,
      material: item.fabric,
      image: item.image,
    })),
  };

  return (
    <>
      <SEO
        title="Portfolio & Production Gallery — DISCREN Apparel Printing Mumbai"
        description="Explore DISCREN's production portfolio of apparel printing in Mumbai. High-definition examples of plastisol, water-based, discharge, 3D puff, high-density, foil, and reflective prints."
        keywords="apparel printing portfolio Mumbai, screen print samples, puff printing examples hoodie, high density print photos, discharge printing on black cotton, reflective t-shirt print gallery"
        schema={workSchema}
      />

      {/* ─────────────────────────────────────────────────────────────────────────────
          SECTION 01 / PRODUCTION ARCHIVE HERO — Pure Typographic Editorial (No Images)
      ───────────────────────────────────────────────────────────────────────────── */}
      <section className="relative pt-24 pb-10 md:pt-28 md:pb-12 bg-[#f4f0e8] border-b border-[#d9d2c6]">
        <div className="container-custom">
          {/* Top Hairline Meta Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-6 border-b border-[#d9d2c6] text-[10px] uppercase tracking-[0.18em] font-extrabold text-[#756d63]">
            <span className="inline-flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#c85d2f]" />
              <span>00 / Production Archive · Jogeshwari West, Mumbai</span>
            </span>
            <span className="text-[#181715]">Active Floor · 07 Ink Systems</span>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            {/* Left: Editorial Display Typography & Actions */}
            <div className="lg:col-span-7">
              <h1 className="text-[clamp(40px,5.6vw,72px)] leading-[0.95] tracking-[-0.055em] font-extrabold text-[#181715] mb-4">
                Our Work.
                <span className="block text-[#c85d2f]">Executed on Our Floor.</span>
              </h1>

              <p className="max-w-[560px] text-[15px] md:text-[16.5px] leading-relaxed text-[#514d47] mb-6">
                A documented archive of B2B garment production runs — spanning high-opacity plastisol, zero-hand water-based pigments, reactive discharge, 3D puff, and high-density silicone.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#work-gallery"
                  className="inline-flex items-center gap-2 rounded-full bg-[#181715] hover:bg-[#c85d2f] text-white px-5 py-2.5 text-[12.5px] font-extrabold transition-colors shadow-sm"
                >
                  <span>Browse Production Gallery</span>
                  <ArrowDown className="w-3.5 h-3.5" />
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-[#c9c0b2] bg-[#fbfaf6] hover:border-[#181715] text-[#181715] px-5 py-2.5 text-[12.5px] font-extrabold transition-colors"
                >
                  <span>Request Physical Strike-Off</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#c85d2f]" />
                </Link>
              </div>
            </div>

            {/* Right: Zero-Image Production Ledger Card */}
            <div className="lg:col-span-5">
              <div className="rounded-[20px] bg-[#fbfaf6] border border-[#d9d2c6] overflow-hidden shadow-xs">
                <div className="px-5 py-3 border-b border-[#d9d2c6] flex items-center justify-between text-[10px] uppercase tracking-[0.16em] font-extrabold text-[#756d63]">
                  <span>Archive Ledger</span>
                  <span className="text-[#c85d2f]">Verified B2B Runs</span>
                </div>

                <dl className="grid grid-cols-2 divide-x divide-y divide-[#e2dbd0]">
                  {stats.map((stat) => (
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
                  <span>160°C IR Cured</span>
                  <span>·</span>
                  <span>50+ Wash Cycles</span>
                  <span>·</span>
                  <span>MOQ ~50 Pcs</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────────────────
          SECTION 02 / CAPABILITY LIBRARY — Sticky Left Info + Cards Sliding From Far Left
      ───────────────────────────────────────────────────────────────────────────── */}
      <section className="relative py-12 md:py-16 bg-[#141312] text-white border-b border-[#242220] overflow-x-clip">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full bg-[radial-gradient(circle_at_center,rgba(200,93,47,0.08),transparent_70%)]"
        />

        <div className="container-custom relative z-10">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Column: Sticky Heading, Description & Key Points */}
            <div className="lg:col-span-5 lg:sticky lg:top-24">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#c85d2f]/30 bg-[#c85d2f]/10 px-3 py-1 text-[9.5px] uppercase tracking-[0.18em] font-extrabold text-[#e37b4f] mb-3">
                <span>Capability Library · 07 Techniques</span>
              </div>

              <h2 className="text-[clamp(26px,3.3vw,40px)] leading-[1.06] tracking-[-0.04em] font-extrabold text-white mb-3.5">
                Every Print Tells You How It Was Made.
              </h2>

              <p className="text-[14px] md:text-[15px] text-[#b5af9f] leading-relaxed mb-5">
                Each card in our floor library represents a calibrated printing chemistry. Scroll to inspect the stack, or click any card to filter the production gallery below.
              </p>

              {/* Key Production Points */}
              <ul className="space-y-2.5 text-[13px] text-[#d1ccc4] mb-6 border-t border-white/10 pt-5">
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#e37b4f] shrink-0 mt-0.5" />
                  <span>Seven specialized ink systems — from zero-hand water-based to 3D silicone &amp; puff.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#e37b4f] shrink-0 mt-0.5" />
                  <span>Calibrated 160°C infrared curing and 50+ wash-cycle durability verification.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#e37b4f] shrink-0 mt-0.5" />
                  <span>Consistent B2B batch execution from 50-piece sampling to 1,000+ unit runs.</span>
                </li>
              </ul>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => handleSelectTechnique('All')}
                  aria-pressed={activeCategory === 'All'}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-[11.5px] font-extrabold uppercase tracking-wider border transition-all cursor-pointer ${
                    activeCategory === 'All'
                      ? 'bg-[#c85d2f] text-white border-[#c85d2f] shadow-md shadow-[#c85d2f]/20'
                      : 'bg-white/[0.04] text-[#d1ccc4] border-white/15 hover:border-white/40 hover:text-white'
                  }`}
                >
                  <span>All Capabilities</span>
                  <span className="rounded-full bg-black/25 px-2 py-0.5 text-[10px] tabular-nums">
                    {String(workData.length).padStart(2, '0')}
                  </span>
                </button>

                <Link
                  to="/capabilities"
                  className="inline-flex items-center gap-1.5 text-[12px] font-extrabold text-[#e37b4f] hover:text-white transition-colors"
                >
                  <span>Full Floor Specs</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Right Column: Cards Sliding From Right on Scroll (Stationary Observer Wrapper) */}
            <div className="lg:col-span-7 flex flex-col gap-3.5">
              {techniqueSummary.map((tech, idx) => {
                const isActive = activeCategory === tech.name;
                const isVisible = Boolean(visibleCards[idx]);

                return (
                  <div
                    key={tech.name}
                    ref={(el) => {
                      cardRefs.current[idx] = el;
                    }}
                    data-card-idx={idx}
                  >
                    <button
                      type="button"
                      onClick={() => handleSelectTechnique(tech.name)}
                      aria-pressed={isActive}
                      className={`group w-full text-left rounded-[18px] p-4 md:p-5 border transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-x-0 ${
                        isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-[28vw]'
                      } ${
                        isActive
                          ? 'bg-[#c85d2f]/15 border-[#e37b4f] shadow-[0_0_24px_rgba(200,93,47,0.18)]'
                          : 'bg-[#1b1917] border-white/10 hover:border-white/25 hover:bg-[#221f1c]'
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                        {/* Specimen Thumbnail */}
                        <div className="w-full sm:w-24 h-28 sm:h-24 rounded-[12px] overflow-hidden bg-[#292722] border border-white/10 shrink-0">
                          {tech.image && (
                            <img
                              src={tech.image}
                              alt={tech.name}
                              loading="lazy"
                              decoding="async"
                              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                          )}
                        </div>

                        {/* Card Content */}
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2 mb-1.5">
                            <span
                              className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[9.5px] font-extrabold tracking-[0.14em] uppercase border ${
                                isActive
                                  ? 'bg-[#c85d2f] text-white border-[#c85d2f]'
                                  : 'bg-white/[0.04] text-[#e37b4f] border-white/10'
                              }`}
                            >
                              STACK · {tech.index}
                            </span>

                            <span className="inline-flex items-center gap-1 text-[10.5px] font-extrabold uppercase tracking-wider text-[#a9a49b] group-hover:text-white transition-colors">
                              <span>{isActive ? 'Active Filter' : 'Filter Gallery'}</span>
                              <ArrowRight className="w-3.5 h-3.5 text-[#e37b4f] transition-transform duration-200 group-hover:translate-x-0.5" />
                            </span>
                          </div>

                          <h3 className="text-[16px] md:text-[17px] font-extrabold text-white tracking-[-0.02em] leading-snug mb-1 group-hover:text-[#e37b4f] transition-colors">
                            {tech.name}
                          </h3>

                          <p className="text-[12px] text-[#a9a49b] leading-snug mb-2.5">
                            {tech.technique}
                          </p>

                          {/* Compact Spec Pills */}
                          <div className="flex flex-wrap gap-1.5 text-[10.5px] text-[#d1ccc4]">
                            <span className="rounded-full bg-white/[0.05] border border-white/10 px-2.5 py-0.5">
                              {tech.inkType}
                            </span>
                            <span className="rounded-full bg-white/[0.05] border border-white/10 px-2.5 py-0.5">
                              {tech.fabric}
                            </span>
                            <span className="rounded-full bg-white/[0.05] border border-white/10 px-2.5 py-0.5">
                              {tech.finish}
                            </span>
                          </div>
                        </div>
                      </div>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────────────────
          SECTION 03 / PORTFOLIO GALLERY — Compact Spotlight + Uniform 3×2 Grid
      ───────────────────────────────────────────────────────────────────────────── */}
      <section id="work-gallery" className="py-10 md:py-14 bg-[#f4f0e8] border-b border-[#d9d2c6] scroll-mt-16">
        <div className="container-custom">
          {/* Header + Filter Controls */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6 pb-5 border-b border-[#d9d2c6]">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#d9d2c6] bg-[#fbfaf6] px-3 py-1 text-[9.5px] uppercase tracking-[0.18em] font-extrabold text-[#756d63] mb-2">
                <span>02 / Production Gallery</span>
              </div>
              <h2 className="text-[clamp(24px,3.1vw,36px)] leading-[1.06] tracking-[-0.04em] font-extrabold text-[#181715]">
                Finished Runs &amp; Garment Proof.
              </h2>
            </div>

            {/* Compact Filter Pills */}
            <div className="flex flex-wrap items-center gap-1.5">
              {categories.map((cat) => {
                const isSelected = activeCategory === cat;
                const label = cat === 'All' ? 'All Runs' : cat.replace(' Printing', '');
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    aria-pressed={isSelected}
                    className={`px-3 py-1.5 rounded-full text-[11px] font-extrabold transition-all border cursor-pointer ${
                      isSelected
                        ? 'bg-[#181715] text-white border-[#181715] shadow-xs'
                        : 'bg-[#fbfaf6] text-[#555047] border-[#d9d2c6] hover:border-[#181715] hover:text-[#181715]'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>

          {filteredWork.length > 0 ? (
            <div className="space-y-4">
              {/* Lead Spotlight Card (Shown for Filtered View or as Lead Item 01 in All View) */}
              {(() => {
                const lead = filteredWork[0];
                return (
                  <article
                    role="button"
                    tabIndex={0}
                    onClick={() => setSelectedWork(lead)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedWork(lead);
                      }
                    }}
                    className="rounded-[22px] bg-[#fbfaf6] border border-[#d9d2c6] hover:border-[#181715] overflow-hidden shadow-sm hover:shadow-md transition-all grid lg:grid-cols-12 items-stretch cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-2"
                  >
                    <div className="lg:col-span-6 relative aspect-[16/10] lg:aspect-auto lg:max-h-[280px] bg-[#242220] overflow-hidden">
                      <img
                        src={lead.image}
                        alt={lead.title}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <span className="absolute top-3.5 left-3.5 rounded-full bg-[#181715]/85 backdrop-blur-md text-white text-[9.5px] font-extrabold uppercase tracking-wider px-3 py-1 border border-white/15">
                        {lead.category}
                      </span>
                    </div>

                    <div className="lg:col-span-6 p-5 md:p-6 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-[#c85d2f]">
                            {lead.technique}
                          </span>
                          <span className="text-[10.5px] font-bold text-[#756d63]">
                            {lead.format}
                          </span>
                        </div>
                        <h3 className="text-[20px] md:text-[24px] font-extrabold tracking-[-0.03em] text-[#181715] group-hover:text-[#c85d2f] transition-colors mb-2">
                          {lead.title}
                        </h3>
                        <p className="text-[13px] md:text-[13.5px] text-[#555047] leading-relaxed mb-4">
                          {lead.description}
                        </p>
                      </div>

                      <div className="pt-3.5 border-t border-[#d9d2c6] flex flex-wrap items-center justify-between gap-3">
                        <div className="flex flex-wrap gap-1.5 text-[10.5px] font-bold text-[#181715]">
                          <span className="rounded-full bg-[#f4f0e8] border border-[#d9d2c6] px-2.5 py-1">
                            {lead.details.inkType}
                          </span>
                          <span className="rounded-full bg-[#f4f0e8] border border-[#d9d2c6] px-2.5 py-1">
                            {lead.fabric}
                          </span>
                        </div>
                        <span className="inline-flex items-center gap-1.5 text-[11.5px] font-extrabold text-[#181715] group-hover:text-[#c85d2f] transition-colors">
                          <Maximize2 className="w-3.5 h-3.5" />
                          <span>Inspect Dossier</span>
                        </span>
                      </div>
                    </div>
                  </article>
                );
              })()}

              {/* Uniform 3-Column Grid for Remaining Items (Exact 3×2 when All is selected) */}
              {filteredWork.length > 1 && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredWork.slice(1).map((item) => (
                    <article
                      key={item.id}
                      role="button"
                      tabIndex={0}
                      aria-label={`View production details for ${item.title}`}
                      onClick={() => setSelectedWork(item)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedWork(item);
                        }
                      }}
                      className="rounded-[18px] bg-[#fbfaf6] border border-[#d9d2c6] hover:border-[#181715] overflow-hidden group cursor-pointer transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md flex flex-col focus-visible:outline-2 focus-visible:outline-offset-2"
                    >
                      <div className="relative aspect-[16/10] bg-[#242220] overflow-hidden">
                        <img
                          src={item.image}
                          alt={item.title}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                          <span className="rounded-full bg-[#181715]/85 backdrop-blur-md text-white text-[9px] font-extrabold uppercase tracking-wider px-2.5 py-1 border border-white/15">
                            {item.category}
                          </span>
                          <span className="w-7 h-7 rounded-full bg-white/90 text-[#181715] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                            <Maximize2 className="w-3 h-3" />
                          </span>
                        </div>
                      </div>

                      <div className="p-4 flex-1 flex flex-col justify-between">
                        <div>
                          <span className="block text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#c85d2f] mb-1">
                            {item.technique}
                          </span>
                          <h3 className="text-[16px] font-extrabold text-[#181715] tracking-[-0.02em] leading-snug mb-1.5 group-hover:text-[#c85d2f] transition-colors">
                            {item.title}
                          </h3>
                          <p className="text-[12px] text-[#555047] leading-relaxed line-clamp-2 mb-3">
                            {item.description}
                          </p>
                        </div>

                        <div className="pt-2.5 border-t border-[#d9d2c6]/70 flex items-center justify-between text-[11px] text-[#6e6a63]">
                          <span className="font-semibold truncate">{item.fabric}</span>
                          <span className="text-[#181715] font-extrabold shrink-0 ml-2">{item.format}</span>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className="text-center py-14 bg-[#fbfaf6] border border-[#d9d2c6] rounded-[20px] px-6">
              <p className="text-[15px] text-[#6e6a63] mb-3">
                No projects in “{activeCategory}” yet.
              </p>
              <button
                type="button"
                onClick={() => setActiveCategory('All')}
                className="text-[12.5px] font-extrabold text-[#c85d2f] hover:underline cursor-pointer"
              >
                Show all work
              </button>
            </div>
          )}

          <WorkLightbox item={selectedWork} onClose={() => setSelectedWork(null)} />
        </div>
      </section>

      <CTASection />
    </>
  );
};
