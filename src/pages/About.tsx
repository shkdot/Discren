import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { SEO } from '../components/SEO';
import { CTASection } from '../components/CTASection';
import { companyData } from '../data/companyData';
import { Shield, Layers, Target, ArrowRight } from 'lucide-react';
import Timeline from '../components/ui/timeline';

const approach = [
  {
    icon: Layers,
    title: 'Garment & Fabric First',
    text: 'Fabric composition (100% cotton, fleece, French terry, or synthetic blends) dictates ink choice, mesh count, and flash cure temperatures to prevent shrinkage or dye migration.',
  },
  {
    icon: Target,
    title: 'Artwork & Technique Alignment',
    text: 'Design requirements determine whether plastisol, water-based, discharge, 3D puff, high-density silicone, metallic foil, or reflective inks deliver the desired hand-feel and visual sharpness.',
  },
  {
    icon: Shield,
    title: 'Sampling & Risk Elimination',
    text: 'When print parameters or fabric swatch reactions present uncertainty, paid sample tests are performed so output is verified before launching bulk runs.',
  },
];

const audience = [
  { title: 'Clothing Brands', text: 'Independent streetwear & fashion labels building core collections.' },
  { title: 'Garment Manufacturers', text: 'Apparel production factories requiring specialized printing job-work.' },
  { title: 'Apparel Businesses', text: 'Merchandise companies requiring consistent bulk apparel execution.' },
  { title: 'Cut Panel Buyers', text: 'Manufacturers needing flat panel printing prior to final assembly.' },
];

const principles = [
  { title: 'Print Quality', text: 'Sharp edges, even ink deposition, and proper heat curing for wash fastness.' },
  { title: 'Suitable Methods', text: 'Honest recommendations on which technique matches your budget and artwork.' },
  { title: 'Garment Compatibility', text: 'Evaluating fabric stretch, weave, and thickness prior to press runs.' },
  { title: 'Production Consistency', text: 'Maintaining print placement and color registration across the entire batch.' },
  { title: 'Bulk Requirements', text: 'Optimized workflows for orders ranging from ~50 to 1,000+ pieces.' },
  { title: 'Practical Communication', text: 'Clear timelines, realistic capacities, and straightforward terms.' },
];

export const About: React.FC = () => {
  const [heroMounted, setHeroMounted] = useState(false);

  useEffect(() => {
    const raf = requestAnimationFrame(() => setHeroMounted(true));
    return () => cancelAnimationFrame(raf);
  }, []);

  const stats = [
    { value: '25+', label: 'Years of experience' },
    { value: '~50', label: 'Starting MOQ' },
    { value: '1,000+', label: 'Bulk capacity' },
    { value: '3–5 days', label: 'Sample turnaround' },
  ];

  const aboutSchema = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: 'About DISCREN Apparel Printing',
    description: 'B2B apparel printing and garment production job-work facility in Jogeshwari West, Mumbai with 25+ years operational heritage.',
    mainEntity: {
      '@type': 'LocalBusiness',
      name: 'DISCREN',
      foundingLocation: 'Jogeshwari West, Mumbai, Maharashtra, India',
      description: 'Dedicated apparel printing partner for fashion labels, clothing brands, and garment manufacturers across India.',
      knowsAbout: [
        'Plastisol Screen Printing',
        'Water-Based Pigment Printing',
        'Discharge Printing',
        'High-Density 3D Silicone Printing',
        'Puff Printing',
        'Metallic and Foil Screen Printing',
        'Glow in the Dark and Reflective Printing',
        'Cut Panel Apparel Job-Work',
        'Bulk T-Shirt and Hoodie Printing'
      ]
    }
  };

  return (
    <>
      <SEO
        title="About DISCREN — 25+ Years B2B Apparel Printing in Mumbai"
        description="Learn about DISCREN, a B2B apparel printing partner based in Jogeshwari West, Mumbai. 25+ years of precision printing experience, fabric-first approach, and bulk job-work."
        keywords="about DISCREN, apparel printing company Mumbai, garment job work Jogeshwari, screen printing factory Maharashtra, Farooqui Arts heritage, B2B clothing manufacturing Mumbai"
        schema={aboutSchema}
      />

      {/* ─────────────────────────────────────────────────────────────────────────────
          SECTION 01 / ABOUT HERO — Zero-Image Typographic Split + Heritage Ledger
      ───────────────────────────────────────────────────────────────────────────── */}
      <section className="relative pt-24 pb-10 md:pt-28 md:pb-12 bg-[#f4f0e8] border-b border-[#d9d2c6]">
        <div className="container-custom">
          {/* Top Hairline Meta Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-6 border-b border-[#d9d2c6] text-[10px] uppercase tracking-[0.18em] font-extrabold text-[#756d63]">
            <span className="inline-flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#c85d2f]" />
              <span>00 / About DISCREN · Jogeshwari West, Mumbai</span>
            </span>
            <span className="text-[#181715]">25+ Years Heritage · B2B Job-Work</span>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            {/* Left: Editorial Display Typography & Actions */}
            <div
              className={`lg:col-span-7 transition-all duration-500 ease-out motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 ${
                heroMounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
              }`}
            >
              <h1 className="text-[clamp(38px,5.2vw,66px)] leading-[0.96] tracking-[-0.055em] font-extrabold text-[#181715] mb-4">
                Built for Brands.
                <span className="block text-[#c85d2f]">Engineered for Bulk.</span>
              </h1>

              <p className="max-w-[560px] text-[15px] md:text-[16.5px] leading-relaxed text-[#514d47] mb-6">
                A dedicated B2B apparel printing partner in Jogeshwari West, Mumbai — combining 25+ years of screen-printing craft with disciplined batch consistency.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-[#181715] hover:bg-[#c85d2f] text-white px-5 py-2.5 text-[12.5px] font-extrabold transition-colors shadow-sm"
                >
                  <span>Discuss Your Production</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  to="/capabilities"
                  className="inline-flex items-center gap-2 rounded-full border border-[#c9c0b2] bg-[#fbfaf6] hover:border-[#181715] text-[#181715] px-5 py-2.5 text-[12.5px] font-extrabold transition-colors"
                >
                  <span>Explore Capabilities</span>
                </Link>
              </div>
            </div>

            {/* Right: Zero-Image Studio Heritage Ledger */}
            <div
              style={{ transitionDelay: heroMounted ? '90ms' : '0ms' }}
              className={`lg:col-span-5 transition-all duration-500 ease-out motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 ${
                heroMounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
              }`}
            >
              <div className="rounded-[20px] bg-[#fbfaf6] border border-[#d9d2c6] overflow-hidden shadow-xs">
                <div className="px-5 py-3 border-b border-[#d9d2c6] flex items-center justify-between text-[10px] uppercase tracking-[0.16em] font-extrabold text-[#756d63]">
                  <span>Studio Heritage</span>
                  <span className="text-[#c85d2f]">Mumbai Floor</span>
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
                  <span>B2B Job-Work Only</span>
                  <span>·</span>
                  <span>Cut Panels &amp; Finished</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

          {/* 01 / OUR APPROACH — cream, sticky heading beside numbered rows */}
      <section className="py-20 md:py-28 bg-[#f4f0e8]">
        <div className="container-custom">
          <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-10 lg:gap-16 items-start">
            <div className="lg:sticky lg:top-28">
              <div className="text-[11px] tracking-[0.14em] uppercase text-[#c85d2f] font-extrabold mb-3">
                01 / OUR APPROACH
              </div>
              <h2 className="text-[clamp(30px,4.4vw,50px)] leading-[1.02] tracking-[-0.055em] font-extrabold text-[#181715] mb-5">
                Printing is Not One-Size-Fits-All.
              </h2>
              <p className="text-[17px] text-[#6e6a63] leading-relaxed max-w-[460px]">
                Every garment, fabric weave, ink density, and graphic design calls for a deliberate production decision.
                We approach every order with technical assessment first.
              </p>
            </div>

            <div className="border-t border-[#d9d2c6]">
              {approach.map((item, i) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="group flex gap-5 md:gap-7 py-7 md:py-8 border-b border-[#d9d2c6]"
                  >
                    <span className="shrink-0 w-11 h-11 rounded-[14px] bg-[#c85d2f]/10 text-[#c85d2f] flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </span>
                    <div>
                      <span className="block text-[11px] font-extrabold tracking-[0.14em] text-[#c85d2f] mb-2">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <h3 className="text-[22px] md:text-[26px] tracking-[-0.035em] font-extrabold text-[#181715] mb-2 transition-colors group-hover:text-[#c85d2f]">
                        {item.title}
                      </h3>
                      <p className="text-[15px] text-[#6e6a63] leading-relaxed max-w-[560px]">{item.text}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 02 / WHO WE WORK WITH — inverted band to break the cream */}
      <section className="py-20 md:py-28 bg-[#1b1a18] text-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-10 lg:gap-16 items-start">
            <div className="lg:sticky lg:top-28">
              <div className="text-[11px] tracking-[0.14em] uppercase text-[#e37b4f] font-extrabold mb-3">
                02 / TARGET AUDIENCE
              </div>
              <h2 className="text-[clamp(30px,4.4vw,50px)] leading-[1.02] tracking-[-0.055em] font-extrabold mb-5">
                Who We Work With
              </h2>
              <p className="text-[17px] text-[#d1ccc4] leading-relaxed max-w-[460px] mb-6">
                DISCREN is built specifically for business-to-business apparel workflows.
              </p>

              <div className="rounded-[18px] bg-[#c85d2f]/10 border border-[#c85d2f]/30 p-6 max-w-[460px]">
                <p className="text-[14px] text-[#e8c4b3] leading-relaxed">
                  We do not operate as an individual consumer print shop or retail custom gift counter.
                </p>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              {audience.map((item, i) => (
                <div
                  key={item.title}
                  className="rounded-[18px] bg-[#242220] border border-white/10 p-6 transition-colors duration-300 hover:border-[#e37b4f]/60"
                >
                  <span className="block text-[11px] font-extrabold tracking-[0.14em] text-[#e37b4f] mb-3">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="text-[19px] tracking-[-0.03em] font-extrabold text-white mb-2">{item.title}</h3>
                  <p className="text-[13.5px] text-[#a9a49b] leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 03 / CORE PRINCIPLES — sand band, no card boxes for contrast */}
      <section className="py-20 md:py-28 bg-[#e7dfd2] border-y border-[#c9c0b2]">
        <div className="container-custom">
          <div className="max-w-[680px] mb-14">
            <div className="text-[11px] tracking-[0.14em] uppercase text-[#c85d2f] font-extrabold mb-3">
              03 / CORE PRINCIPLES
            </div>
            <h2 className="text-[clamp(30px,4.4vw,50px)] leading-[1.02] tracking-[-0.055em] font-extrabold text-[#181715] mb-4">
              What We Focus On
            </h2>
            <p className="text-[17px] text-[#5f5951] leading-relaxed">
              Our operations in Jogeshwari West prioritize print reliability, production consistency, and clear commercial expectations.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-8">
            {principles.map((item, i) => (
              <div key={item.title} className="border-t border-[#c9c0b2] pt-5">
                <span className="block text-[11px] font-extrabold tracking-[0.14em] text-[#c85d2f] mb-2.5">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="text-[19px] tracking-[-0.03em] font-extrabold text-[#181715] mb-2">{item.title}</h3>
                <p className="text-[14px] text-[#5f5951] leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 04 / OUR STORY — Timeline scroll section */}
      <section className="bg-[#f4f0e8]">
        {/* Section header above the sticky scroll zone */}
        <div className="container-custom pt-20 md:pt-28 pb-10 md:pb-14">
          <div className="max-w-[660px]">
            <div className="text-[11px] tracking-[0.14em] uppercase text-[#c85d2f] font-extrabold mb-3">
              04 / OUR STORY
            </div>
            <h2 className="text-[clamp(30px,4.4vw,50px)] leading-[1.05] tracking-[-0.05em] font-extrabold text-[#181715] mb-4">
              25+ Years of Print Heritage.
            </h2>
            <p className="text-[16px] md:text-[17px] text-[#6e6a63] leading-relaxed max-w-[520px]">
              From a single screen-printing press in Jogeshwari West to a structured B2B production partner — scroll through the milestones that shaped DISCREN.
            </p>
          </div>
        </div>

        <Timeline
          title="Our Story"
          periodLabel="2010 – 2024"
          backgroundColor="#f4f0e8"
          textColor="#181715"
          mutedTextColor="#6e6a63"
          activeColor="#c85d2f"
          imageUrl="/images/screen_print.webp"
          imageAlt="DISCREN screen printing studio — garment printing carousel and squeegee"
          duration={1.4}
        />
      </section>

      {/* Final CTA */}
      <CTASection />
    </>
  );
};
