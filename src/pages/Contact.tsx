import React, { useEffect, useRef, useState } from 'react';
import { SEO } from '../components/SEO';
import { ContactForm } from '../components/ContactForm';
import { CTASection } from '../components/CTASection';
import { companyData } from '../data/companyData';
import { ArrowDown, ArrowRight, CheckCircle2, MapPin, Phone, Mail, MessageSquare } from 'lucide-react';
import { InstagramIcon } from '../components/Icons';

/** What happens after an enquiry is submitted. */
const nextSteps = [
  { title: 'We Review Your Requirement', text: 'We look at the garment, quantity, artwork, printing method and desired result to understand the job.' },
  { title: 'We Discuss the Printing Approach', text: 'If you know your method, we work with that. If unsure, we discuss suitable options based on fabric and desired finish.' },
  { title: 'We Clarify the Details', text: 'We discuss artwork, colours, placement, garment condition, quantities and other production details properly.' },
  { title: 'Sampling When Required', text: 'For unfamiliar fabrics or new requirements, a paid sample can be produced before bulk production.' },
  { title: 'Quotation & Confirmation', text: 'We discuss applicable pricing, production timeline and terms. Production moves forward after order confirmation.' },
  { title: 'Production Execution', text: 'The approved requirement moves into production, continuously observed so issues can be addressed as they arise.' },
];

/** Details that speed up a quote — mirrors the client checklist on the Process page. */
const enquiryHelper = [
  { title: 'Garment', text: 'What are you printing on? T-shirts, polos, hoodies, shirts, sportswear, uniforms or another garment.' },
  { title: 'Quantity', text: 'Approximate number of pieces you need printed (e.g. ~50, 100, 500, 1,000+ pieces).' },
  { title: 'Artwork', text: 'Share the design you\'re planning to print, along with any relevant colour or placement details.' },
  { title: 'Printing Requirement', text: 'Tell us the method or finish you have in mind — plastisol, water-based, discharge, puff, high-density, metallic/foil, or reflective — or ask for guidance.' },
  { title: 'Timeline', text: 'Mention when you need production completed, particularly for collection launches or deadlines.' },
  { title: 'Anything Specific', text: 'Include any details that affect the job, such as cut panels, finished garments, or fabric composition.' },
];

const experienceLabel = companyData.experienceYears.toUpperCase();
const heroEyebrow = `${experienceLabel} OF APPAREL PRINTING EXPERIENCE · ${companyData.area.toUpperCase()}, ${companyData.city.toUpperCase()}`;

export const Contact: React.FC = () => {
  const [heroMounted, setHeroMounted] = useState(false);
  const [formVisible, setFormVisible] = useState(false);
  const formSectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const raf = requestAnimationFrame(() => setHeroMounted(true));
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    const el = formSectionRef.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setFormVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setFormVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -20px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  const contactSchema = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: 'Contact DISCREN Apparel Printing',
    description: 'Direct contact details and quotation request channel for DISCREN B2B apparel printing in Jogeshwari West, Mumbai.',
    mainEntity: {
      '@type': 'LocalBusiness',
      name: 'DISCREN',
      telephone: '+919987635634',
      email: 'info.discren@gmail.com',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Opposite Vijay Vishal Building, Jogeshwari West',
        addressLocality: 'Mumbai',
        addressRegion: 'Maharashtra',
        postalCode: '400102',
        addressCountry: 'IN',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: '19.1363',
        longitude: '72.8468',
      },
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
          opens: '09:00',
          closes: '20:00',
        },
      ],
    },
  };

  return (
    <>
      <SEO
        title="Contact & Request a Quote — DISCREN Apparel Printing Mumbai"
        description="Connect with DISCREN in Jogeshwari West, Mumbai. Request quotes for B2B garment printing, submit tech packs, or consult on bulk orders (MOQ ~50 pcs) with experienced craftsmen."
        keywords="contact DISCREN, apparel printing quote Mumbai, garment job work inquiry, screen printing factory Jogeshwari West, bulk t-shirt printer contact, fashion brand printing partner"
        schema={contactSchema}
      />

      {/* ─────────────────────────────────────────────────────────────────────────────
          SECTION 01 / CONTACT HERO — Zero-Image Typographic Split + Direct Desk
      ───────────────────────────────────────────────────────────────────────────── */}
      <section className="relative pt-24 pb-10 md:pt-28 md:pb-12 bg-[#f4f0e8] border-b border-[#d9d2c6]">
        <div className="container-custom">
          {/* Top Hairline Meta Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-6 border-b border-[#d9d2c6] text-[10px] uppercase tracking-[0.18em] font-extrabold text-[#756d63]">
            <span className="inline-flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#c85d2f]" />
              <span>{heroEyebrow}</span>
            </span>
            <span className="text-[#181715]">Direct B2B Desk · Mon–Sat 09:00–20:00</span>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            {/* Left: Editorial Display Typography & Actions */}
            <div
              className={`lg:col-span-7 transition-all duration-500 ease-out motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 ${
                heroMounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
              }`}
            >
              <h1 className="text-[clamp(38px,5.2vw,66px)] leading-[0.96] tracking-[-0.055em] font-extrabold text-[#181715] mb-4">
                Let&apos;s Talk About
                <span className="block text-[#c85d2f]">Your Print Run.</span>
              </h1>

              <p className="max-w-[560px] text-[15px] md:text-[16.5px] leading-relaxed text-[#514d47] mb-6">
                Planning a new collection or bulk job-work order? Share your garment type, piece count, and target finish — we&apos;ll recommend the right ink system and timeline.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#quote-form"
                  className="inline-flex items-center gap-2 rounded-full bg-[#181715] hover:bg-[#c85d2f] text-white px-5 py-2.5 text-[12.5px] font-extrabold transition-colors shadow-sm"
                >
                  <span>Request a Quote</span>
                  <ArrowDown className="w-3.5 h-3.5" />
                </a>
                <a
                  href={companyData.whatsappPlaceholder}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#c9c0b2] bg-[#fbfaf6] hover:border-[#181715] text-[#181715] px-5 py-2.5 text-[12.5px] font-extrabold transition-colors"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-[#c85d2f]" />
                  <span>WhatsApp Us</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#c85d2f]" />
                </a>
              </div>
            </div>

            {/* Right: Zero-Image Direct Floor Desk Card */}
            <div
              style={{ transitionDelay: heroMounted ? '90ms' : '0ms' }}
              className={`lg:col-span-5 transition-all duration-500 ease-out motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 ${
                heroMounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
              }`}
            >
              <div className="rounded-[20px] bg-[#fbfaf6] border border-[#d9d2c6] overflow-hidden shadow-xs">
                <div className="px-5 py-3 border-b border-[#d9d2c6] flex items-center justify-between text-[10px] uppercase tracking-[0.16em] font-extrabold text-[#756d63]">
                  <span>Direct Floor Desk</span>
                  <span className="text-[#c85d2f]">Fastest Response</span>
                </div>

                <div className="divide-y divide-[#e2dbd0] text-[13px]">
                  <a
                    href={companyData.whatsappPlaceholder}
                    target="_blank"
                    rel="noreferrer"
                    className="px-5 py-3 flex items-center justify-between gap-3 hover:bg-white transition-colors group"
                  >
                    <span className="inline-flex items-center gap-2.5 font-bold text-[#181715]">
                      <MessageSquare className="w-4 h-4 text-[#c85d2f]" />
                      <span>WhatsApp Desk</span>
                    </span>
                    <span className="text-[12px] font-extrabold text-[#c85d2f] group-hover:underline">
                      Chat Now →
                    </span>
                  </a>

                  <a
                    href={companyData.phoneHref}
                    className="px-5 py-3 flex items-center justify-between gap-3 hover:bg-white transition-colors"
                  >
                    <span className="inline-flex items-center gap-2.5 font-bold text-[#181715]">
                      <Phone className="w-4 h-4 text-[#6e6a63]" />
                      <span>Phone</span>
                    </span>
                    <span className="text-[12.5px] font-semibold text-[#555047] tabular-nums">
                      {companyData.phonePlaceholder}
                    </span>
                  </a>

                  <a
                    href={companyData.emailHref}
                    className="px-5 py-3 flex items-center justify-between gap-3 hover:bg-white transition-colors"
                  >
                    <span className="inline-flex items-center gap-2.5 font-bold text-[#181715]">
                      <Mail className="w-4 h-4 text-[#6e6a63]" />
                      <span>Email</span>
                    </span>
                    <span className="text-[12.5px] font-semibold text-[#555047]">
                      {companyData.emailPlaceholder}
                    </span>
                  </a>

                  <a
                    href={companyData.googleMapsPlaceholder}
                    target="_blank"
                    rel="noreferrer"
                    className="px-5 py-3 flex items-center justify-between gap-3 hover:bg-white transition-colors"
                  >
                    <span className="inline-flex items-center gap-2.5 font-bold text-[#181715]">
                      <MapPin className="w-4 h-4 text-[#6e6a63]" />
                      <span>Production Unit</span>
                    </span>
                    <span className="text-[12px] font-semibold text-[#555047]">
                      Jogeshwari West, Mumbai
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────────────────
          SECTION 02 / QUOTE FORM & FLOOR UNIT SIDEBAR
      ───────────────────────────────────────────────────────────────────────────── */}
      <section id="quote-form" className="py-10 md:py-14 bg-[#f4f0e8] border-b border-[#d9d2c6] scroll-mt-16">
        <div
          ref={formSectionRef}
          className={`container-custom transition-all duration-600 ease-out motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 ${
            formVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            {/* Left: Interactive Quote Form */}
            <div className="lg:col-span-7">
              <ContactForm />
            </div>

            {/* Right: Sticky Unit Location & Quote Prep Sidebar */}
            <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-4">
              {/* Production Unit Card */}
              <div className="rounded-[20px] bg-[#fbfaf6] border border-[#d9d2c6] p-5 md:p-6 shadow-xs">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#c85d2f]">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>Mumbai Production Unit</span>
                  </span>
                  <a
                    href={companyData.instagramPlaceholder}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#6e6a63] hover:text-[#181715] transition-colors"
                  >
                    <InstagramIcon className="w-3.5 h-3.5" />
                    <span>@DISCREN</span>
                  </a>
                </div>

                <h2 className="text-[20px] font-extrabold tracking-[-0.03em] text-[#181715] mb-1.5">
                  Jogeshwari West, Mumbai
                </h2>
                <p className="text-[13px] text-[#555047] leading-relaxed mb-4">
                  Convenient for Mumbai apparel brands, merchandisers, and garment units to drop off blanks, inspect strike-offs, and coordinate bulk dispatches.
                </p>

                <dl className="space-y-2 pt-3 border-t border-[#d9d2c6] text-[12.5px]">
                  <div className="flex justify-between gap-3">
                    <dt className="font-bold text-[#181715]">Landmark</dt>
                    <dd className="text-[#555047] text-right">Opposite Vijay Vishal Building</dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="font-bold text-[#181715]">Floor Hours</dt>
                    <dd className="text-[#555047] text-right">Mon–Sat, 09:00–20:00</dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="font-bold text-[#181715]">Order Scope</dt>
                    <dd className="text-[#555047] text-right">B2B Job-Work (~50 to 1,000+ pcs)</dd>
                  </div>
                </dl>

                <div className="pt-4 mt-4 border-t border-[#d9d2c6] flex items-center justify-between gap-3">
                  <a
                    href={companyData.googleMapsPlaceholder}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-[12.5px] font-extrabold text-[#181715] hover:text-[#c85d2f] transition-colors"
                  >
                    <span>Open in Google Maps</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#c85d2f]" />
                  </a>
                  <a
                    href={companyData.whatsappPlaceholder}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[12px] font-extrabold text-[#c85d2f] hover:underline"
                  >
                    WhatsApp Location →
                  </a>
                </div>
              </div>

              {/* Quick Quote Prep Card */}
              <div className="rounded-[20px] bg-[#141312] text-white border border-[#242220] p-5 md:p-6">
                <span className="block text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#e37b4f] mb-1.5">
                  Faster Quotation
                </span>
                <h3 className="text-[17px] font-extrabold tracking-[-0.02em] text-white mb-3">
                  Helpful Details to Include
                </h3>

                <ul className="grid grid-cols-2 gap-2 text-[11.5px] text-[#d1ccc4] mb-3.5">
                  {[
                    'Garment base',
                    'Piece quantity',
                    'Artwork file',
                    'Ink / finish',
                    'Print placement',
                    'Target deadline',
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#e37b4f] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <p className="text-[11.5px] text-[#a9a49b] leading-relaxed pt-3 border-t border-white/10">
                  Not sure which ink system suits your fabric? Share what you have and our floor team will recommend the best method.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 01 / WHAT HAPPENS NEXT — inverted band to break the cream */}
      <section className="py-20 md:py-28 bg-[#1b1a18] text-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-10 lg:gap-16 items-start">
            <div className="lg:sticky lg:top-28">
              <div className="text-[11px] tracking-[0.14em] uppercase text-[#e37b4f] font-extrabold mb-3">
                01 / WHAT HAPPENS NEXT
              </div>
              <h2 className="text-[clamp(28px,4vw,44px)] leading-[1.05] tracking-[-0.05em] font-extrabold mb-4">
                From Enquiry to a Clear Production Plan.
              </h2>
              <p className="text-[16px] text-[#d1ccc4] leading-relaxed max-w-[440px]">
                Once you send us your requirement, we first look at the details you've provided and understand what you're trying to produce.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-x-10 gap-y-9">
              {nextSteps.map((step, i) => (
                <div key={step.title} className="border-t border-white/15 pt-5">
                  <span className="block text-[11px] font-extrabold tracking-[0.14em] text-[#e37b4f] mb-2.5">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="text-[18px] tracking-[-0.03em] font-extrabold text-white mb-2 leading-snug">
                    {step.title}
                  </h3>
                  <p className="text-[14px] text-[#a9a49b] leading-relaxed">{step.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

          {/* 02 / ENQUIRY HELPER — sand band, hairline list rather than another card grid */}
      <section className="py-20 md:py-28 bg-[#e7dfd2] border-y border-[#c9c0b2]">
        <div className="container-custom">
          <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-10 lg:gap-16 items-start">
            <div className="lg:sticky lg:top-28">
              <div className="text-[11px] tracking-[0.14em] uppercase text-[#c85d2f] font-extrabold mb-3">
                02 / ENQUIRY HELPER
              </div>
              <h2 className="text-[clamp(28px,4vw,44px)] leading-[1.05] tracking-[-0.05em] font-extrabold text-[#181715] mb-4">
                Make Your Enquiry Easier.
              </h2>
              <p className="text-[16px] text-[#5f5951] leading-relaxed max-w-[440px]">
                You don't need to have every production detail finalized before contacting us. Having the following ready helps us understand your requirement more quickly.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              {enquiryHelper.map((item, i) => (
                <div key={item.title} className="rounded-[18px] bg-[#fbfaf6] border border-[#c9c0b2] p-6">
                  <span className="block text-[11px] font-extrabold tracking-[0.14em] text-[#c85d2f] mb-2.5">
                    {String(i + 1).padStart(2, '0')} — {item.title}
                  </span>
                  <p className="text-[13.5px] text-[#5f5951] leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

          {/* Final CTA Banner */}
      <CTASection
        kicker={heroEyebrow}
        title="Ready to Discuss Your Requirement?"
        description="Whether you're planning a new clothing collection, producing garments in bulk or looking for a printing partner for your business, start by telling us what you need."
      />
    </>
  );
};
