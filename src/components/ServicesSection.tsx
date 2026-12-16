import { useState } from 'react';
import { ArrowRight, Ship, Plane, Truck, Warehouse, CheckCircle2, X, ExternalLink } from 'lucide-react';
import {
  SERVICES,
  ADDITIONAL_CAPABILITIES,
  ServiceItem,
} from '../data/logisticsData';
import ScrollReveal from './ScrollReveal';

const FACEBOOK_VIDEO_SHARE_URL = 'https://www.facebook.com/share/v/1FbrukWkVm/';
const FACEBOOK_VIDEO_CANONICAL_URL =
  'https://www.facebook.com/lionsgatelogisticsltd/videos/586146986103142/';
const FACEBOOK_VIDEO_EMBED_SRC = `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(
  FACEBOOK_VIDEO_CANONICAL_URL
)}&show_text=false&t=0`;

interface ServicesSectionProps {
  onOpenQuote: (defaultMode?: string) => void;
}

const SERVICE_ICONS: Record<string, typeof Ship> = {
  'sea-freight': Ship,
  'air-freight': Plane,
  'road-freight': Truck,
  warehousing: Warehouse,
};

export default function ServicesSection({ onOpenQuote }: ServicesSectionProps) {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [showAllCapabilities, setShowAllCapabilities] = useState(false);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  return (
    <section id="services" className="bg-white py-20 lg:py-24">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Narrative Column */}
          <ScrollReveal delay={0.05} yOffset={24} className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#D9530F] mb-2">Our Services</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight leading-tight text-balance mb-4">
              Complete Logistics Solutions for{' '}
              <span className="text-[#D9530F]">Your Business</span>
            </h2>
            <p className="text-slate-600 text-base leading-relaxed mb-7 max-w-md">
              From regional linehaul to global ocean and air corridors, we deliver end-to-end
              freight programs engineered for speed, cargo security, and predictable landed cost.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => setShowAllCapabilities((prev) => !prev)}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#D9530F] hover:bg-[#C2450A] rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
              >
                <span>{showAllCapabilities ? 'Hide Extra Capabilities' : 'Explore All Services'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {showAllCapabilities && (
              <div className="mt-6 pt-6 border-t border-slate-200 space-y-4">
                {ADDITIONAL_CAPABILITIES.map((cap) => (
                  <div key={cap.id} className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-display text-sm font-bold text-slate-900">
                        {cap.title}
                      </h3>
                      <p className="text-xs text-slate-600 mt-1 leading-relaxed">{cap.detail}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenQuote(cap.title)}
                      className="text-xs font-semibold text-[#D9530F] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Inquire
                    </button>
                  </div>
                ))}
              </div>
            )}
          </ScrollReveal>

          {/* Right 2x2 Dynamic Card Grid */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {SERVICES.map((service, idx) => {
                const Icon = SERVICE_ICONS[service.id] ?? Ship;
                const isBroken = brokenImages[service.id];
                // Subtle architectural stagger on desktop matching mockup rhythm
                const offsetClass = idx % 2 === 1 ? 'sm:translate-y-4' : '';

                return (
                  <ScrollReveal
                    key={service.id}
                    delay={0.12 + idx * 0.11}
                    yOffset={28}
                    className={offsetClass}
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedService(service)}
                      className="group relative w-full text-left rounded-2xl overflow-hidden bg-[#0B2235] aspect-[4/3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 cursor-pointer transition-transform duration-200 hover:-translate-y-1"
                    >
                      {!isBroken && service.image ? (
                        <img
                          src={service.image}
                          alt={service.title}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setBrokenImages((prev) => ({ ...prev, [service.id]: true }))
                          }
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-[#0B2235] to-[#1D3E5A] flex items-center justify-center">
                          <Icon className="w-12 h-12 text-orange-400/70" />
                        </div>
                      )}

                      {/* Measured bottom scrim for accessible white labels */}
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#061421]/90 via-[#061421]/30 to-transparent"
                      />

                      <div className="absolute inset-x-0 bottom-0 p-5 flex items-end justify-between gap-3">
                        <div>
                          <h3 className="font-display text-lg font-bold text-white leading-snug">
                            {service.title}
                          </h3>
                          <p className="text-xs text-slate-200 mt-0.5">{service.tagline}</p>
                        </div>
                        <span className="w-8 h-8 rounded-full bg-white/15 group-hover:bg-[#D9530F] text-white flex items-center justify-center shrink-0 transition-colors duration-150">
                          <ArrowRight className="w-4 h-4" />
                        </span>
                      </div>
                    </button>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </div>

        {/* Who Are We — Company Video Block (same white section, no separating line) */}
        <div id="who-are-we" className="mt-20 lg:mt-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left 16:9 Company Video Player */}
          <ScrollReveal delay={0.08} yOffset={28} className="lg:col-span-7">
            <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-[#081B2B] border border-slate-200 shadow-sm">
              <iframe
                src={FACEBOOK_VIDEO_EMBED_SRC}
                title="What We Do Here At Lionsgate Logistics Ltd. Co."
                className="w-full h-full border-0"
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                allowFullScreen
                loading="lazy"
              />
            </div>
            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 px-1">
              <span>What We Do Here At Lionsgate Logistics Ltd.</span>
              <a
                href={FACEBOOK_VIDEO_SHARE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[#D9530F] hover:underline"
              >
                <span>Watch on Facebook</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </ScrollReveal>

          {/* Right Narrative Column */}
          <ScrollReveal delay={0.24} yOffset={24} className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#D9530F] mb-2">Who Are We</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight leading-tight text-balance mb-4">
              Built on Trust. Driven by{' '}
              <span className="text-[#D9530F]">Solution Always.</span>
            </h2>
            <p className="text-slate-600 text-base leading-relaxed mb-6">
              Lionsgate Logistics Ltd. is an accredited custom house agent working with all shipping
              lines and terminals in Ghana. From port clearance and bonded warehousing to nationwide
              transportation and international freight forwarding, we solve complex cargo challenges
              every day.
            </p>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-slate-500">
              <span>Tema Comm. 2, Ghana</span>
              <span aria-hidden="true">·</span>
              <span>All Shipping Lines &amp; Terminals</span>
              <span aria-hidden="true">·</span>
              <span>Solution Always</span>
            </div>
          </ScrollReveal>
        </div>
      </div>

      {/* Service Specification Modal */}
      {selectedService && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
          onClick={() => setSelectedService(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-lg w-full overflow-hidden border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            {selectedService.image && !brokenImages[selectedService.id] && (
              <div className="relative h-48 bg-[#0B2235]">
                <img
                  src={selectedService.image}
                  alt={selectedService.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 to-transparent" />
                <button
                  type="button"
                  onClick={() => setSelectedService(null)}
                  aria-label="Close service details"
                  className="absolute top-3 right-3 w-9 h-9 rounded-full bg-slate-950/60 hover:bg-slate-950 text-white flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
                <div className="absolute bottom-4 left-5">
                  <h3 id="service-modal-title" className="font-display text-2xl font-bold text-white">
                    {selectedService.title}
                  </h3>
                </div>
              </div>
            )}

            <div className="p-6 space-y-5">
              <p className="text-sm text-slate-600 leading-relaxed">{selectedService.description}</p>

              <div className="grid grid-cols-2 gap-4 py-3 border-y border-slate-200 text-sm">
                <div>
                  <span className="block text-xs text-slate-500">Transit Window</span>
                  <span className="font-semibold text-slate-900 tabular-nums">
                    {selectedService.transitWindow}
                  </span>
                </div>
                <div>
                  <span className="block text-xs text-slate-500">Equipment &amp; Capacity</span>
                  <span className="font-semibold text-slate-900">
                    {selectedService.capacityRange}
                  </span>
                </div>
              </div>

              <ul className="space-y-2.5">
                {selectedService.highlights.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-[#D9530F] shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedService(null)}
                  className="px-4 py-2.5 text-sm font-medium text-slate-700 hover:text-slate-900 rounded-lg cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const mode = selectedService.title;
                    setSelectedService(null);
                    onOpenQuote(mode);
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#D9530F] hover:bg-[#C2450A] rounded-full cursor-pointer"
                >
                  <span>Request {selectedService.title} Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
