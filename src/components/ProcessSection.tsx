import { useState } from 'react';
import { ClipboardCheck, Radar, PackageCheck, ArrowRight } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Book',
    summary: 'Get a quick quote and confirm your shipment.',
    icon: ClipboardCheck,
    details:
      'Submit origin, destination, and cargo dimensions to receive locked carrier rates and automated customs documentation in under 15 minutes.',
    sla: '15-Minute Quote Turnaround',
  },
  {
    number: '02',
    title: 'Track',
    summary: 'Monitor your cargo in real-time.',
    icon: Radar,
    details:
      'Follow vessel AIS coordinates, flight tarmac scans, and GPS truck checkpoints through a single shipment ID with proactive exception alerts.',
    sla: 'Live GPS & AIS Telemetry',
  },
  {
    number: '03',
    title: 'Deliver',
    summary: 'Safe and on-time delivery to your destination.',
    icon: PackageCheck,
    details:
      'Final-mile drayage and warehouse handoff complete with instant digital Proof of Delivery (POD) and customs clearance archive.',
    sla: '99.3% On-Time Arrival',
  },
];

export default function ProcessSection() {
  const [activeIndex, setActiveIndex] = useState(1);
  const current = PROCESS_STEPS[activeIndex];

  return (
    <section id="process" className="bg-[#081B2B] text-white py-20 lg:py-24">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <ScrollReveal delay={0.05} yOffset={22} className="max-w-xl">
            <p className="text-sm font-semibold text-orange-400 mb-2">Our Process</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight leading-tight text-balance">
              Simple Steps to <span className="text-orange-400">Move Your Cargo</span>
            </h2>
            <p className="text-slate-300 text-base mt-3 leading-relaxed">
              From booking to final-mile delivery, every handoff is transparent, verified, and
              hassle-free.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.18} yOffset={16} className="shrink-0">
            <p className="font-display italic text-lg font-semibold text-slate-200">
              Your Cargo, <span className="text-orange-400">Our Priority</span>
            </p>
          </ScrollReveal>
        </div>

        {/* 3-Step Flow */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
          {PROCESS_STEPS.map((step, index) => {
            const Icon = step.icon;
            const isActive = index === activeIndex;
            return (
              <ScrollReveal key={step.number} delay={0.12 + index * 0.14} yOffset={28}>
                <button
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className={`group w-full h-full text-left p-6 rounded-2xl border transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 ${
                    isActive
                      ? 'bg-[#0F2C44] border-orange-400'
                      : 'bg-[#0B2235] border-white/10 hover:border-white/25'
                  }`}
                >
                  <div className="flex items-center justify-between mb-6">
                    <div
                      className={`w-14 h-14 rounded-full flex items-center justify-center transition-colors duration-150 ${
                        isActive
                          ? 'bg-[#D9530F] text-white'
                          : 'bg-white/10 text-orange-300 group-hover:bg-white/15'
                      }`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <span
                      className={`font-mono text-xs font-semibold tabular-nums ${
                        isActive ? 'text-orange-400' : 'text-slate-400'
                      }`}
                    >
                      {step.number}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-xl font-bold text-white">
                      {step.number}. {step.title}
                    </h3>
                    {index < PROCESS_STEPS.length - 1 && (
                      <ArrowRight className="hidden md:block w-4 h-4 text-white/30" />
                    )}
                  </div>

                  <p className="text-sm text-slate-300 mt-2 leading-relaxed">{step.summary}</p>
                </button>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Selected Step Detail Strip */}
        <ScrollReveal delay={0.44} yOffset={20}>
          <div className="mt-6 p-6 rounded-2xl bg-[#0B2235] border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold text-orange-400">
                Step {current.number} · {current.title}
              </span>
              <p className="text-sm text-slate-200 mt-1 leading-relaxed">{current.details}</p>
            </div>
            <div className="font-mono text-xs font-semibold text-white bg-[#081B2B] border border-white/15 px-4 py-2.5 rounded-lg whitespace-nowrap shrink-0 tabular-nums">
              {current.sla}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
