import { ArrowRight, Globe2, MapPin, Play, ShieldCheck, Clock } from 'lucide-react';
import { useState } from 'react';
import { motion } from 'motion/react';
import { HERO_IMAGE } from '../data/logisticsData';

interface HeroProps {
  onOpenQuote: (defaultMode?: string) => void;
  onOpenOverview: () => void;
}

const CAPABILITY_PILLARS = [
  {
    icon: Globe2,
    title: 'Global Network',
    description: 'Worldwide reach, local support',
  },
  {
    icon: MapPin,
    title: 'Real-Time Tracking',
    description: 'Know where your cargo is, always',
  },
  {
    icon: ShieldCheck,
    title: 'Secure Handling',
    description: 'Your goods, our priority',
  },
  {
    icon: Clock,
    title: 'On-Time Delivery',
    description: 'Because your time matters',
  },
];

export default function Hero({ onOpenQuote, onOpenOverview }: HeroProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="top" className="relative bg-[#071828] overflow-hidden min-h-[680px] lg:min-h-[740px] flex flex-col justify-between">
      {!imgError ? (
        <img
          src={HERO_IMAGE}
          alt="Lionsgate Logistics Ltd. freight truck, container ship, and cargo plane operating at sunset"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-[#071828] via-[#0F2C44] to-[#1A3A52]" />
      )}

      {/* Measured contrast scrims ensuring >4.5:1 text legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#061421]/95 via-[#061421]/78 to-[#061421]/25"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#061421]/75 to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#061421]/90 via-[#061421]/45 to-transparent"
      />

      {/* Main Hero Copy */}
      <div className="relative z-10 max-w-[1200px] mx-auto w-full px-4 sm:px-6 pt-28 pb-10 lg:pt-36 lg:pb-12 flex-1 flex items-center">
        <div className="max-w-xl">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="text-sm font-medium tracking-wide text-orange-300 mb-3"
          >
            Accredited Custom House Agent · Ghana
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="font-display font-bold text-white tracking-tight leading-[1.08] text-[clamp(2.25rem,4.4vw,3.75rem)] text-balance mb-5"
          >
            Your Cargo
            <span className="block text-orange-400">Our Commitment</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-md mb-8"
          >
            An accredited custom house agent working with all shipping lines and terminals in
            Ghana for seamless imports, exports, warehousing, and freight forwarding.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap items-center gap-4"
          >
            <button
              type="button"
              onClick={() => onOpenQuote()}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#D9530F] hover:bg-[#C2450A] rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#071828]"
            >
              <span>Get a Quote</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onOpenOverview}
              className="inline-flex items-center gap-2.5 px-5 py-3 text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/25 rounded-full backdrop-blur-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span className="w-6 h-6 rounded-full bg-white text-[#081B2B] inline-flex items-center justify-center">
                <Play className="w-3 h-3 fill-current ml-0.5" />
              </span>
              <span>Watch Overview</span>
            </button>
          </motion.div>
        </div>
      </div>

      {/* 4-Column Capability Strip Integrated Inside Hero */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-w-[1200px] mx-auto w-full px-4 sm:px-6 pb-8"
      >
        <div className="bg-[#061421]/75 backdrop-blur-md border border-white/15 rounded-2xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
            {CAPABILITY_PILLARS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: 0.5 + idx * 0.09,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="flex items-center gap-3.5 px-5 py-4"
                >
                  <div className="w-10 h-10 rounded-full bg-orange-500/15 border border-orange-400/30 text-orange-400 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="font-display text-sm font-bold text-white">
                      {item.title}
                    </h2>
                    <p className="text-xs text-slate-300 mt-0.5">{item.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
