import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { SEO } from '../components/SEO';
import { ArrowLeft, ArrowRight } from 'lucide-react';

/** Floor directory routes so a lost visitor can jump straight to any section. */
const destinations = [
  { to: '/', label: 'Home', hint: 'Studio overview & capabilities' },
  { to: '/capabilities', label: 'Capabilities', hint: '7 ink systems & technical specs' },
  { to: '/work', label: 'Our Work', hint: 'Production archive & samples' },
  { to: '/process', label: 'Process', hint: '7-stage B2B print workflow' },
  { to: '/faq', label: 'FAQ', hint: 'MOQs, artwork & timelines' },
  { to: '/contact', label: 'Contact', hint: 'Request a quote or strike-off' },
];

export const NotFound: React.FC = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const raf = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <>
      <SEO
        title="Page Not Found — DISCREN Apparel Printing"
        description="The page you are looking for doesn't exist or may have been moved."
        noIndex
      />

      <section className="relative min-h-[calc(100vh-76px)] flex items-center bg-[#141312] text-white overflow-hidden pt-24 pb-12 md:pt-28 md:pb-16 border-b border-[#242220]">
        {/* Subtle ambient terracotta glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 w-[440px] h-[440px] rounded-full bg-[radial-gradient(circle_at_center,rgba(200,93,47,0.12),transparent_70%)]"
        />

        <div className="container-custom relative z-10 w-full">
          {/* Top Hairline Meta Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-8 border-b border-white/10 text-[10px] uppercase tracking-[0.18em] font-extrabold text-[#8a837a]">
            <span className="inline-flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#e37b4f]" />
              <span>Error 404 · Off Registration</span>
            </span>
            <span className="text-[#d1ccc4]">DISCREN Mumbai · Route Not Found</span>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Column: Architectural 404 Typography & Actions */}
            <div
              className={`lg:col-span-7 transition-all duration-500 ease-out motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 ${
                mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
              }`}
            >
              <div className="text-[clamp(64px,10vw,120px)] leading-[0.88] tracking-[-0.06em] font-extrabold text-[#e37b4f] tabular-nums mb-3 select-none">
                404
              </div>

              <h1 className="text-[clamp(30px,4.2vw,50px)] leading-[1.02] tracking-[-0.045em] font-extrabold text-white mb-4">
                This Page Went Off the Print.
              </h1>

              <p className="text-[15px] md:text-[16px] text-[#b5af9f] leading-relaxed max-w-[520px] mb-7">
                The route you&rsquo;re looking for doesn&rsquo;t exist or may have been moved. Jump back to the studio floor or pick a destination from the directory.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  to="/"
                  className="inline-flex items-center gap-2 rounded-full bg-[#c85d2f] hover:bg-[#e37b4f] text-white px-5 py-2.5 text-[12.5px] font-extrabold transition-colors shadow-sm"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back to Home</span>
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] hover:border-white/40 hover:bg-white/[0.08] text-white px-5 py-2.5 text-[12.5px] font-extrabold transition-colors"
                >
                  <span>Request a Quote</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#e37b4f]" />
                </Link>
              </div>
            </div>

            {/* Right Column: Floor Directory Card */}
            <div
              style={{ transitionDelay: mounted ? '90ms' : '0ms' }}
              className={`lg:col-span-5 transition-all duration-500 ease-out motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 ${
                mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
              }`}
            >
              <nav
                aria-label="Site directory"
                className="rounded-[20px] bg-[#1b1917] border border-white/10 overflow-hidden shadow-lg"
              >
                <div className="px-5 py-3 border-b border-white/10 flex items-center justify-between text-[10px] uppercase tracking-[0.16em] font-extrabold text-[#8a837a]">
                  <span>Floor Directory</span>
                  <span className="text-[#e37b4f]">06 Routes</span>
                </div>

                <div className="divide-y divide-white/10">
                  {destinations.map((item, idx) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      className="px-5 py-3 flex items-center justify-between gap-3 hover:bg-white/[0.04] transition-colors group"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="text-[10px] font-extrabold tracking-[0.14em] text-[#e37b4f] tabular-nums shrink-0">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <div className="min-w-0">
                          <span className="block text-[13.5px] font-extrabold text-white group-hover:text-[#e37b4f] transition-colors">
                            {item.label}
                          </span>
                          <span className="block text-[11px] text-[#8a837a] truncate">
                            {item.hint}
                          </span>
                        </div>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-[#6e6a63] group-hover:text-[#e37b4f] group-hover:translate-x-0.5 transition-all shrink-0" />
                    </Link>
                  ))}
                </div>
              </nav>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default NotFound;