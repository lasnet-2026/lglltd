import { useState } from 'react';
import { Users, BadgeDollarSign, Cpu, Headphones, ArrowRight, ShieldCheck } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

interface WhyChooseUsProps {
  onOpenQuote: (defaultMode?: string) => void;
}

const ADVANTAGES = [
  {
    icon: Users,
    title: 'Experienced Team',
    description: 'Licensed brokers and freight specialists managing your route.',
  },
  {
    icon: BadgeDollarSign,
    title: 'Competitive Pricing',
    description: 'Transparent freight quotes with locked carrier allocations.',
  },
  {
    icon: Cpu,
    title: 'Advanced Technology',
    description: 'Smarter logistics powered by automated milestone alerts.',
  },
  {
    icon: Headphones,
    title: '24/7 Support',
    description: 'Dedicated operations desk ready whenever cargo moves.',
  },
];

export default function WhyChooseUs({ onOpenQuote }: WhyChooseUsProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="about" className="bg-slate-50 border-y border-slate-200">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Left Content Column */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <ScrollReveal delay={0.05} yOffset={22}>
              <p className="text-sm font-semibold text-[#D9530F] mb-2">Why Choose Us</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight leading-tight text-balance mb-4">
                Trusted. Professional.{' '}
                <span className="text-[#D9530F]">Always Ahead.</span>
              </h2>
              <p className="text-slate-600 text-base leading-relaxed mb-8 max-w-lg">
                We combine real-time corridor intelligence, vetted carrier partnerships, and
                hands-on account management to keep your supply chain moving without bottlenecks.
              </p>
            </ScrollReveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-9">
              {ADVANTAGES.map((adv, idx) => {
                const Icon = adv.icon;
                return (
                  <ScrollReveal key={adv.title} delay={0.14 + idx * 0.09} yOffset={20}>
                    <div className="flex items-start gap-3.5">
                      <div className="w-10 h-10 rounded-full bg-orange-100 text-[#D9530F] flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-display text-sm font-bold text-slate-900">
                          {adv.title}
                        </h3>
                        <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                          {adv.description}
                        </p>
                      </div>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>

            <ScrollReveal delay={0.44} yOffset={16}>
              <button
                type="button"
                onClick={() => onOpenQuote()}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#D9530F] hover:bg-[#C2450A] rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
              >
                <span>Get Started Today</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </ScrollReveal>
          </div>

          {/* Right Feature Visual Column */}
          <ScrollReveal delay={0.22} yOffset={28} className="lg:col-span-6 flex items-center">
            <div className="relative w-full h-full min-h-[340px] rounded-2xl overflow-hidden bg-[#2A3336] border border-slate-200">
              {!imgError ? (
                <img
                  src="/assets/aistudio/image_1f306b8a.png"
                  alt="Smiling logistics specialist representing Solution Always service commitment"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover object-center"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center text-slate-200 p-8">
                  <ShieldCheck className="w-12 h-12 text-orange-400 mb-3" />
                  <span className="font-display text-lg font-semibold">Solution Always</span>
                </div>
              )}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
