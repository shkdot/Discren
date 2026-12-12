import React from 'react';
import { Link } from 'react-router-dom';
import { SEO } from '../components/SEO';
import { PageHero } from '../components/PageHero';
import { Button } from '../components/Button';
import { SITE_URL } from '../config/site';
import { CheckCircle2, ArrowRight, ShieldCheck, Layers, Sparkles } from 'lucide-react';

interface ServicePageTemplateProps {
  slug: string;
  methodName: string;
  targetPhrase: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  whatItIs: string;
  bestFor: string[];
  finishFeel: string;
  orderingProcess: string[];
  fabrics: string[];
  image: string;
  relatedServices: Array<{ slug: string; name: string }>;
}

export const ServicePageTemplate: React.FC<ServicePageTemplateProps> = ({
  slug,
  methodName,
  targetPhrase,
  title,
  description,
  h1,
  intro,
  whatItIs,
  bestFor,
  finishFeel,
  orderingProcess,
  fabrics,
  image,
  relatedServices,
}) => {
  const serviceSchema = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: `${methodName} Printing in Mumbai`,
      serviceType: methodName,
      description,
      provider: {
        '@type': 'LocalBusiness',
        name: 'DISCREN',
        url: SITE_URL,
        telephone: '+919987635634',
        email: 'info.discren@gmail.com',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Opposite Vijay Vishal Building, Jogeshwari West',
          addressLocality: 'Jogeshwari West, Mumbai',
          addressRegion: 'Maharashtra',
          postalCode: '400102',
          addressCountry: 'IN',
        },
      },
      areaServed: {
        '@type': 'City',
        name: 'Mumbai',
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: `${SITE_URL}/`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Services',
          item: `${SITE_URL}/services`,
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: `${methodName} Printing`,
          item: `${SITE_URL}/${slug}`,
        },
      ],
    },
  ];

  return (
    <>
      <SEO
        title={title}
        description={description}
        canonicalPath={`/${slug}`}
        schema={serviceSchema}
      />

      <PageHero
        eyebrow={`B2B APPAREL PRINTING · JOGESHWARI WEST, MUMBAI · ${methodName.toUpperCase()}`}
        title={h1}
        subtitle={intro}
      >
        <div className="flex flex-wrap items-center gap-4 pt-4">
          <Button to="/contact" variant="primary">
            Request a Quote for {methodName}
          </Button>
          <Button to="/services" variant="secondary">
            View All Printing Services
          </Button>
        </div>
      </PageHero>

      {/* Main Content Section */}
      <section className="py-16 md:py-24 bg-[#f4f0e8]">
        <div className="container-custom max-w-[1080px]">
          <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-16 items-start">
            <div className="space-y-12">
              {/* Section 1: What It Is */}
              <div className="bg-[#fbfaf6] border border-[#d9d2c6] rounded-[24px] p-8 md:p-10">
                <div className="text-[11px] uppercase tracking-[0.16em] font-extrabold text-[#c85d2f] mb-3">
                  Technical Overview
                </div>
                <h2 className="text-[26px] md:text-[32px] font-extrabold text-[#181715] tracking-[-0.04em] mb-4">
                  What is {methodName} Printing?
                </h2>
                <p className="text-[16px] text-[#514d47] leading-relaxed mb-6">
                  {whatItIs}
                </p>
                <div className="p-4 rounded-xl bg-[#f4f0e8] border border-[#d9d2c6]/60 text-[13px] text-[#6e6a63]">
                  <strong className="text-[#181715]">Local Production Hub:</strong> Formulated, mixed, and cured directly at our garment job-work facility in Jogeshwari West, Mumbai.
                </div>
              </div>

              {/* Section 2: Best For Which Garments */}
              <div className="bg-[#fbfaf6] border border-[#d9d2c6] rounded-[24px] p-8 md:p-10">
                <div className="text-[11px] uppercase tracking-[0.16em] font-extrabold text-[#c85d2f] mb-3">
                  Ideal Applications
                </div>
                <h2 className="text-[26px] md:text-[32px] font-extrabold text-[#181715] tracking-[-0.04em] mb-4">
                  Best For Which Garments and Brands?
                </h2>
                <ul className="space-y-3.5 mt-6">
                  {bestFor.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-[15px] text-[#514d47]">
                      <span className="w-5 h-5 rounded-full bg-[#c85d2f]/10 text-[#c85d2f] flex items-center justify-center shrink-0 mt-0.5">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Section 3: Finish and Hand-Feel */}
              <div className="bg-[#fbfaf6] border border-[#d9d2c6] rounded-[24px] p-8 md:p-10">
                <div className="text-[11px] uppercase tracking-[0.16em] font-extrabold text-[#c85d2f] mb-3">
                  Tactile Quality
                </div>
                <h2 className="text-[26px] md:text-[32px] font-extrabold text-[#181715] tracking-[-0.04em] mb-4">
                  Finish, Hand-Feel & Wash Fastness
                </h2>
                <p className="text-[16px] text-[#514d47] leading-relaxed">
                  {finishFeel}
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {fabrics.map((fabric, idx) => (
                    <span key={idx} className="px-3.5 py-1.5 rounded-full bg-[#f4f0e8] border border-[#d9d2c6] text-[12px] font-bold text-[#181715]">
                      {fabric}
                    </span>
                  ))}
                </div>
              </div>

              {/* Section 4: Ordering Process */}
              <div className="bg-[#fbfaf6] border border-[#d9d2c6] rounded-[24px] p-8 md:p-10">
                <div className="text-[11px] uppercase tracking-[0.16em] font-extrabold text-[#c85d2f] mb-3">
                  Production Steps
                </div>
                <h2 className="text-[26px] md:text-[32px] font-extrabold text-[#181715] tracking-[-0.04em] mb-4">
                  Ordering & Production Process
                </h2>
                <div className="space-y-4 mt-6">
                  {orderingProcess.map((step, idx) => (
                    <div key={idx} className="flex gap-4 p-4 rounded-xl bg-[#f4f0e8] border border-[#d9d2c6]/60">
                      <span className="text-[12px] font-extrabold text-[#c85d2f] tracking-wider shrink-0 mt-0.5">
                        0{idx + 1}
                      </span>
                      <p className="text-[14px] text-[#514d47] leading-relaxed">
                        {step}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar / Floating Card */}
            <aside className="lg:sticky lg:top-28 space-y-6">
              {/* Media Card */}
              <div className="rounded-[24px] overflow-hidden border border-[#d9d2c6] bg-[#181715] shadow-lg">
                <img
                  src={image}
                  alt={`${methodName} sample on finished apparel at DISCREN Mumbai`}
                  className="w-full h-[280px] object-cover opacity-90"
                  width="600"
                  height="400"
                  loading="lazy"
                />
                <div className="p-6 text-white space-y-3">
                  <div className="text-[10px] uppercase tracking-[0.15em] font-extrabold text-[#e37b4f]">
                    Specialized Facility
                  </div>
                  <h3 className="text-[20px] font-extrabold tracking-tight">
                    {methodName} in Mumbai
                  </h3>
                  <p className="text-[13px] text-[#d1ccc4] leading-relaxed">
                    Produced for clothing brands and independent labels with starting runs from ~50 pcs up to 1,000+ bulk pieces.
                  </p>
                  <Button to="/contact" variant="primary" className="w-full justify-center mt-3">
                    Request a Quote
                  </Button>
                </div>
              </div>

              {/* Related Services Links (Internal Linking) */}
              <div className="p-6 rounded-[24px] bg-[#fbfaf6] border border-[#d9d2c6]">
                <h3 className="text-[14px] font-extrabold text-[#181715] uppercase tracking-wider mb-4">
                  Related Printing Methods
                </h3>
                <ul className="space-y-2.5">
                  {relatedServices.map((rel) => (
                    <li key={rel.slug}>
                      <Link
                        to={`/${rel.slug}`}
                        className="group flex items-center justify-between text-[14px] font-semibold text-[#514d47] hover:text-[#c85d2f] transition-colors py-1.5 border-b border-[#d9d2c6]/40"
                      >
                        <span>{rel.name}</span>
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link
                      to="/services"
                      className="inline-block mt-3 text-[12px] uppercase tracking-[0.12em] font-extrabold text-[#c85d2f] hover:underline"
                    >
                      ← All 7 Printing Methods
                    </Link>
                  </li>
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
};
