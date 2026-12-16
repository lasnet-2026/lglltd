import { useState } from 'react';
import {
  ArrowRight,
  Phone,
  Globe,
  MapPin,
  Check,
  X,
} from 'lucide-react';
import { ROAD_FREIGHT_IMAGE } from '../data/logisticsData';
import type { PageRoute } from './Navbar';
import BrandLogo from './BrandLogo';
import ScrollReveal from './ScrollReveal';

interface TestimonialsAndFooterProps {
  showCtaBanner?: boolean;
  onOpenQuote: (defaultMode?: string) => void;
  onNavigate: (page: PageRoute, options?: { sectionId?: string; quoteMode?: string }) => void;
}

export default function TestimonialsAndFooter({
  showCtaBanner = true,
  onOpenQuote,
  onNavigate,
}: TestimonialsAndFooterProps) {
  const [ctaError, setCtaError] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);

  const handleCallCopy = async () => {
    try {
      await navigator.clipboard.writeText('024 481 6490');
    } catch {
      // Clipboard may be unavailable in restricted sandboxes; visual state still shows number
    }
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 3500);
  };

  return (
    <>
      {/* Conversion CTA Banner */}
      {showCtaBanner && (
        <section className="relative bg-[#F5F7FA] overflow-hidden border-y border-slate-200">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-14">
            <ScrollReveal delay={0.1} yOffset={26}>
            <div className="relative rounded-2xl overflow-hidden bg-[#081B2B] border border-slate-200">
              {!ctaError ? (
                <img
                  src={ROAD_FREIGHT_IMAGE}
                  alt="Lionsgate Logistics Ltd. long-haul freight truck on sunset highway"
                  referrerPolicy="no-referrer"
                  onError={() => setCtaError(true)}
                  className="absolute inset-0 w-full h-full object-cover object-center"
                />
              ) : (
                <div className="absolute inset-0 bg-gradient-to-r from-[#081B2B] to-[#1D3E5A]" />
              )}

              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/90 to-white/35"
              />

              <div className="relative z-10 p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                <div className="max-w-lg">
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight text-balance">
                    Let&apos;s Move{' '}
                    <span className="text-[#D9530F]">Your Business Forward</span>
                  </h2>
                  <p className="text-sm sm:text-base text-slate-700 mt-2.5 leading-relaxed">
                    Request a tailored freight quote today and partner with a team built for
                    reliability across every border.
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => onOpenQuote()}
                      className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#D9530F] hover:bg-[#C2450A] rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
                    >
                      <span>Get a Quote</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      onClick={handleCallCopy}
                      className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-slate-900 bg-white hover:bg-slate-100 border border-slate-300 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900"
                    >
                      {copiedPhone ? (
                        <>
                          <Check className="w-4 h-4 text-emerald-700" />
                          <span className="tabular-nums">024 481 6490 Copied</span>
                        </>
                      ) : (
                        <>
                          <Phone className="w-4 h-4 text-[#D9530F]" />
                          <span>Call Dispatch</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="hidden lg:block text-right">
                  <p className="font-display italic text-2xl font-bold text-slate-900 drop-shadow-sm">
                    Fast. Safe.
                    <span className="block text-[#D9530F]">Global.</span>
                  </p>
                </div>
              </div>
            </div>
            </ScrollReveal>
          </div>
        </section>
      )}

      {/* Quiet Structured Footer */}
      <footer id="contact" className="bg-[#06131F] text-slate-300 pt-16 pb-8">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
            <ScrollReveal delay={0.05} yOffset={20} className="lg:col-span-4">
              <button
                type="button"
                onClick={() => onNavigate('home', { sectionId: 'top' })}
                aria-label="Lionsgate Logistics Ltd. Home"
                className="inline-flex items-center cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 rounded-lg"
              >
                <BrandLogo size="footer" />
              </button>
              <p className="text-sm text-slate-400 mt-3 leading-relaxed max-w-xs">
                An accredited custom house agent that works with all shipping lines &amp; terminals
                in Ghana.
              </p>
              <p className="text-xs text-slate-400 mt-4">
                Solution Always · Accredited Custom House Agent
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.14} yOffset={20} className="lg:col-span-2">
              <h3 className="font-display text-sm font-bold text-white mb-4">Quick Links</h3>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('home', { sectionId: 'top' })}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Home
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('home', { sectionId: 'services' })}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Services
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('home', { sectionId: 'who-are-we' })}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Who Are We
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('tracking')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Tracking
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('quote')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Get a Quote
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('contact')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Contact
                  </button>
                </li>
              </ul>
            </ScrollReveal>

            <ScrollReveal delay={0.22} yOffset={20} className="lg:col-span-3">
              <h3 className="font-display text-sm font-bold text-white mb-4">Our Services</h3>
              <ul className="space-y-2.5 text-sm">
                {[
                  'Imports',
                  'Exports',
                  'Warehousing',
                  'Transportation',
                  'Freight Forwarding',
                ].map((svc) => (
                  <li key={svc}>
                    <button
                      type="button"
                      onClick={() =>
                        onOpenQuote(
                          svc === 'Imports' || svc === 'Exports' ? 'Imports & Exports' : svc
                        )
                      }
                      className="hover:text-white transition-colors text-left cursor-pointer"
                    >
                      {svc}
                    </button>
                  </li>
                ))}
              </ul>
            </ScrollReveal>

            <ScrollReveal delay={0.3} yOffset={20} className="lg:col-span-3">
              <h3 className="font-display text-sm font-bold text-white mb-4">Visit &amp; Reach Us</h3>
              <ul className="space-y-3 text-sm">
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
                  <button
                    type="button"
                    onClick={() => onNavigate('contact')}
                    className="text-left hover:text-white transition-colors cursor-pointer"
                  >
                    TDC Tower, 3rd Floor, Tema Comm. 2
                  </button>
                </li>
                <li className="flex items-center gap-2.5">
                  <Globe className="w-4 h-4 text-orange-400 shrink-0" />
                  <a
                    href="https://www.lionsgatelogisticsltd.com"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    www.lionsgatelogisticsltd.com
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-orange-400 shrink-0" />
                  <a href="tel:0244816490" className="tabular-nums hover:text-white transition-colors">
                    024 481 6490
                  </a>
                </li>
              </ul>
              <button
                type="button"
                onClick={() => onOpenQuote()}
                className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#D9530F] hover:bg-[#C2450A] rounded-full transition-colors cursor-pointer"
              >
                <span>Get a Quote</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </ScrollReveal>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
            <p>&copy; 2026 Lionsgate Logistics Ltd. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <button
                type="button"
                onClick={() => setLegalModal('privacy')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => setLegalModal('terms')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Terms &amp; Conditions
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Legal Policy Modal */}
      {legalModal && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setLegalModal(null)}
        >
          <div
            className="bg-white text-slate-900 rounded-2xl max-w-lg w-full p-6 border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 border-b border-slate-200">
              <h3 className="font-display text-lg font-bold">
                {legalModal === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions'}
              </h3>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                aria-label="Close modal"
                className="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="py-4 text-sm text-slate-600 space-y-3 leading-relaxed">
              {legalModal === 'privacy' ? (
                <>
                  <p>
                    Lionsgate Logistics Ltd. processes commercial shipment metadata, customs
                    declarations, and contact information solely to fulfill freight forwarding and
                    customs clearance obligations.
                  </p>
                  <p>
                    We do not sell shipper manifests or client contact records to third-party data
                    brokers.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    All international ocean, air, and road carriage arranged through Lionsgate
                    Logistics Ltd. is governed by applicable Incoterms 2020, Montreal Convention,
                    and Hague-Visby Rules.
                  </p>
                  <p>
                    Transit windows provided in instant quotes represent typical carrier schedules
                    subject to port congestion and customs inspection clearance.
                  </p>
                </>
              )}
            </div>
            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                className="px-5 py-2 text-sm font-semibold text-white bg-[#081B2B] hover:bg-[#0F2C44] rounded-full cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
