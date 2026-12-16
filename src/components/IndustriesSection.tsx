import { useState } from 'react';
import ScrollReveal from './ScrollReveal';

interface PartnersSectionProps {
  onOpenQuote: (defaultMode?: string) => void;
}

interface PartnerInfo {
  id: string;
  name: string;
  role: string;
}

const ROW_TOP: PartnerInfo[] = [
  {
    id: 'gpha',
    name: 'Ghana Ports and Harbours Authority',
    role: 'Port authority & terminal operations across Tema and Takoradi Harbours.',
  },
  {
    id: 'msc',
    name: 'MSC',
    role: 'Global container shipping line with direct weekly calls into Tema Port.',
  },
  {
    id: 'hapag',
    name: 'Hapag-Lloyd',
    role: 'International liner shipping partner linking Ghana with European & Asian ports.',
  },
];

const ROW_MIDDLE: PartnerInfo[] = [
  {
    id: 'cmacgm',
    name: 'CMA CGM',
    role: 'Global maritime carrier supporting containerized imports and reefer exports.',
  },
  {
    id: 'lasnet',
    name: 'Lasnet Solutions',
    role: 'Enterprise logistics technology & customs workflow partner.',
  },
];

const ROW_BOTTOM: PartnerInfo[] = [
  {
    id: 'maersk',
    name: 'Maersk',
    role: 'Integrated ocean carrier serving West African container terminals.',
  },
];

function PartnerLogo({
  id,
  brokenMap,
  onMarkBroken,
}: {
  id: string;
  brokenMap: Record<string, boolean>;
  onMarkBroken: (id: string) => void;
}) {
  switch (id) {
    case 'gpha':
      return !brokenMap.gpha ? (
        <img
          src="/assets/aistudio/image_a347f8a4.png"
          alt="Ghana Ports and Harbours Authority"
          referrerPolicy="no-referrer"
          onError={() => onMarkBroken('gpha')}
          className="h-16 sm:h-20 w-auto max-w-[300px] object-contain mix-blend-multiply"
        />
      ) : (
        <span className="font-display text-base font-bold text-[#1E6BA8]">
          GHANA PORTS AND HARBOURS AUTHORITY
        </span>
      );

    case 'msc':
      return !brokenMap.msc ? (
        <img
          src="/assets/aistudio/image_9fd81b0a.png"
          alt="MSC Mediterranean Shipping Company"
          referrerPolicy="no-referrer"
          onError={() => onMarkBroken('msc')}
          className="h-16 sm:h-20 w-auto object-contain mix-blend-multiply"
        />
      ) : (
        <span className="font-display text-2xl font-black text-slate-900">MSC</span>
      );

    case 'lasnet':
      return !brokenMap.lasnet ? (
        <img
          src="/assets/aistudio/image_176fe097.png"
          alt="Lasnet Solutions"
          referrerPolicy="no-referrer"
          onError={() => onMarkBroken('lasnet')}
          className="h-16 sm:h-20 w-auto object-contain mix-blend-multiply"
        />
      ) : (
        <span className="font-display text-lg font-extrabold text-[#082447]">
          LASNET SOLUTIONS
        </span>
      );

    case 'hapag':
      return !brokenMap.hapag ? (
        <img
          src="/assets/aistudio/image_ce7003a6.png"
          alt="Hapag-Lloyd"
          referrerPolicy="no-referrer"
          onError={() => onMarkBroken('hapag')}
          className="h-14 sm:h-16 w-auto max-w-[260px] object-contain mix-blend-multiply"
        />
      ) : (
        <span className="font-display text-xl font-extrabold text-[#003366]">Hapag-Lloyd</span>
      );

    case 'cmacgm':
      return (
        <svg viewBox="0 0 210 74" className="h-16 sm:h-20 w-auto" aria-label="CMA CGM">
          <path d="M36 16 Q72 2 104 6 Q88 12 36 16 Z" fill="#E31837" />
          <text
            x="16"
            y="45"
            fill="#E31837"
            fontFamily="Plus Jakarta Sans, sans-serif"
            fontWeight="900"
            fontSize="26"
            letterSpacing="0.5"
          >
            CMA
          </text>
          <text
            x="92"
            y="45"
            fill="#0F3A7D"
            fontFamily="Plus Jakarta Sans, sans-serif"
            fontWeight="900"
            fontSize="26"
            letterSpacing="0.5"
          >
            CGM
          </text>
          <path d="M104 66 Q142 70 176 54 Q146 61 104 66 Z" fill="#0F3A7D" />
        </svg>
      );

    case 'maersk':
      return (
        <div className="flex items-center gap-3">
          <svg viewBox="0 0 48 48" className="w-12 h-12 sm:w-14 sm:h-14 shrink-0" aria-hidden="true">
            <rect width="48" height="48" rx="6" fill="#42B0D5" />
            <polygon
              points="24,8 27.5,18.5 38.5,16 30.5,24 38.5,32 27.5,29.5 24,40 20.5,29.5 9.5,32 17.5,24 9.5,16 20.5,18.5"
              fill="#FFFFFF"
            />
          </svg>
          <span className="font-display text-xl sm:text-2xl font-bold tracking-wider text-slate-900">
            MAERSK
          </span>
        </div>
      );

    default:
      return null;
  }
}

export default function IndustriesSection({ onOpenQuote }: PartnersSectionProps) {
  const [activePartner, setActivePartner] = useState<PartnerInfo>(ROW_TOP[0]);
  const [brokenMap, setBrokenMap] = useState<Record<string, boolean>>({});

  const markBroken = (id: string) => {
    setBrokenMap((prev) => ({ ...prev, [id]: true }));
  };

  const renderTier = (partners: PartnerInfo[], gapClass: string, baseDelay: number) => (
    <div className={`flex flex-wrap items-center justify-center ${gapClass}`}>
      {partners.map((partner, idx) => {
        const isSelected = activePartner.id === partner.id;
        return (
          <ScrollReveal key={partner.id} delay={baseDelay + idx * 0.09} yOffset={22}>
            <button
              type="button"
              onClick={() => setActivePartner(partner)}
              onMouseEnter={() => setActivePartner(partner)}
              onFocus={() => setActivePartner(partner)}
              aria-label={`${partner.name}: ${partner.role}`}
              className={`px-6 py-4 flex items-center justify-center bg-transparent transition-all duration-150 cursor-pointer hover:scale-105 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 rounded-xl ${
                isSelected ? 'opacity-100 scale-[1.02]' : 'opacity-85 hover:opacity-100'
              }`}
            >
              <PartnerLogo id={partner.id} brokenMap={brokenMap} onMarkBroken={markBroken} />
            </button>
          </ScrollReveal>
        );
      })}
    </div>
  );

  return (
    <section id="partners" className="bg-white text-slate-900 py-20 lg:py-24">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Centered Header */}
        <ScrollReveal delay={0.05} yOffset={22} className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-sm font-semibold text-[#D9530F] mb-2">
            Trusted by Clients
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#081B2B] tracking-tight text-balance">
            Companies &amp; partners we work with
          </h2>
        </ScrollReveal>

        {/* Descending Pyramid Logo Layout (3 -> 2 -> 1) */}
        <div className="space-y-8 max-w-5xl mx-auto">
          {renderTier(ROW_TOP, 'gap-8 sm:gap-12 lg:gap-14', 0.12)}
          {renderTier(ROW_MIDDLE, 'gap-8 sm:gap-14 lg:gap-20', 0.32)}
          {renderTier(ROW_BOTTOM, 'gap-8', 0.48)}
        </div>

        {/* Quiet Context Bar for Selected Partner */}
        <ScrollReveal delay={0.54} yOffset={16}>
          <div className="mt-14 pt-6 border-t border-slate-200 max-w-4xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-center sm:text-left">
            <div>
              <span className="font-display text-sm font-bold text-slate-900">
                {activePartner.name}
              </span>
              <p className="text-xs sm:text-sm text-slate-600 mt-0.5">{activePartner.role}</p>
            </div>
            <button
              type="button"
              onClick={() => onOpenQuote()}
              className="text-xs font-semibold text-[#D9530F] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              Book a shipment with our carrier partners &rarr;
            </button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
