import { FormEvent, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Globe2,
  MapPin,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import TdcLocationMap from './TdcLocationMap';
import ScrollReveal from './ScrollReveal';

interface ContactPageProps {
  onBackHome: () => void;
  onOpenQuote: (defaultMode?: string) => void;
  onGoTracking: () => void;
}

export default function ContactPage({
  onBackHome,
  onOpenQuote,
  onGoTracking,
}: ContactPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState('Customs Clearance & Imports');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText('024 481 6490');
    } catch {
      // Clipboard may be unavailable in restricted frames
    }
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 3000);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name.trim()) {
      setError('Please enter your full name or company name.');
      return;
    }
    if (!emailPattern.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!message.trim()) {
      setError('Please write a brief message about how our team can assist you.');
      return;
    }

    setError(null);
    const refId = `MSG-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(refId);
  };

  const handleReset = () => {
    setSubmittedRef(null);
    setMessage('');
  };

  return (
    <div className="bg-slate-50">
      {/* Dark Header Band for Transparent Navbar Contrast */}
      <div className="bg-[#081B2B] text-white pt-28 pb-14 border-b border-white/10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 text-xs font-medium text-slate-300 hover:text-white mb-5 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </button>

          <p className="text-sm font-semibold text-orange-400 mb-2">
            Tema Headquarters · Ghana
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-balance">
            Contact <span className="text-orange-400">Lionsgate Logistics</span>
          </h1>
          <p className="text-slate-300 text-base mt-3 max-w-2xl leading-relaxed">
            Visit our team at TDC Tower, 3rd Floor in Community 2, Tema, or reach our accredited
            custom house desk directly for imports, exports, warehousing, and freight coordination.
          </p>
        </div>
      </div>

      {/* Main Contact + Live Map Workspace */}
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-14 lg:py-16 space-y-10">
        {/* Top Interactive Map & Direct Desk Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Direct Office Info & Hours */}
          <ScrollReveal delay={0.08} yOffset={24} className="lg:col-span-5 space-y-5">
            <div className="bg-[#081B2B] text-white rounded-2xl p-6 sm:p-7 border border-white/10">
              <p className="text-xs font-semibold text-orange-400">Lionsgate Logistics Ltd.</p>
              <h2 className="font-display text-xl font-bold mt-1">
                Head Office &amp; Operations Desk
              </h2>
              <p className="text-sm text-slate-300 mt-2 leading-relaxed">
                An accredited custom house agent working directly with Ghana Ports and Harbours
                Authority, shipping lines, and port terminals.
              </p>

              <ul className="mt-6 pt-5 border-t border-white/10 space-y-4 text-sm text-slate-200">
                <li className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-white">Physical Address</div>
                    <div className="text-slate-300 text-xs mt-0.5">
                      TDC Tower, 3rd Floor, Tema Comm. 2, Ghana
                    </div>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <div className="font-semibold text-white">Direct Dispatch Line</div>
                    <div className="flex items-center gap-3 mt-0.5">
                      <a
                        href="tel:0244816490"
                        className="tabular-nums text-xs text-slate-300 hover:text-white"
                      >
                        024 481 6490
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyPhone}
                        className="inline-flex items-center gap-1 text-[11px] font-medium text-orange-300 hover:text-orange-200 cursor-pointer"
                      >
                        {copiedPhone ? (
                          <>
                            <Check className="w-3 h-3" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Globe2 className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-white">Official Website</div>
                    <a
                      href="https://www.lionsgatelogisticsltd.com"
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs text-slate-300 hover:text-white mt-0.5 inline-block"
                    >
                      www.lionsgatelogisticsltd.com
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-white">Operating Hours</div>
                    <div className="text-xs text-slate-300 mt-0.5 space-y-0.5">
                      <p>Mon – Fri: 8:00 AM – 5:30 PM GMT</p>
                      <p>Saturday: 9:00 AM – 2:00 PM GMT</p>
                    </div>
                  </div>
                </li>
              </ul>

              <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onOpenQuote()}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#D9530F] hover:bg-[#C2450A] rounded-full transition-colors cursor-pointer"
                >
                  <span>Request a Quote</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={onGoTracking}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-slate-200 hover:text-white border border-white/20 hover:border-white/40 rounded-full transition-colors cursor-pointer"
                >
                  <span>Track Cargo</span>
                </button>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-5 flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-orange-50 text-[#D9530F] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display text-sm font-bold text-slate-900">
                  Solution Always · Accredited Agent
                </h3>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  Walk-in consultations and shipping document drop-offs are welcome at our 3rd
                  Floor office inside TDC Tower, Community 2.
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* Right: Live Google Map of TDC Towers Community 2 */}
          <ScrollReveal delay={0.24} yOffset={24} className="lg:col-span-7">
            <TdcLocationMap />
          </ScrollReveal>
        </div>

        {/* Contact Inquiry Form Card */}
        <ScrollReveal delay={0.14} yOffset={24}>
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 lg:p-10">
          {submittedRef ? (
            <div className="py-6 text-center space-y-4 max-w-lg mx-auto">
              <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h2 className="font-display text-2xl font-bold text-slate-900">
                Message Received
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Thank you, <strong className="text-slate-900">{name}</strong>. Your inquiry
                regarding <strong className="text-slate-900">{topic}</strong> has been logged under
                reference{' '}
                <span className="font-mono font-semibold text-slate-900">{submittedRef}</span>. Our
                Tema desk will respond to {email} shortly.
              </p>
              <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-5 py-2.5 text-sm font-semibold text-white bg-[#D9530F] hover:bg-[#C2450A] rounded-full cursor-pointer"
                >
                  Send Another Message
                </button>
                <button
                  type="button"
                  onClick={onBackHome}
                  className="px-5 py-2.5 text-sm font-semibold text-slate-700 hover:text-slate-900 border border-slate-300 rounded-full cursor-pointer"
                >
                  Return Home
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-4 space-y-3">
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#D9530F]">
                  <Building2 className="w-4 h-4" />
                  <span>Direct Inquiry</span>
                </div>
                <h2 className="font-display text-2xl font-bold text-slate-900 tracking-tight">
                  Send Us a Message
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Have a customs clearance question, bill of lading inquiry, or port delivery
                  schedule request? Write directly to our Tema operations team.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="lg:col-span-8 space-y-4">
                {error && (
                  <div
                    role="alert"
                    className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-800"
                  >
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="c-name"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Full Name / Company
                    </label>
                    <input
                      id="c-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Akosua Boateng"
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="c-email"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="c-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="c-phone"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Phone Number (Optional)
                    </label>
                    <input
                      id="c-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="024 481 6490"
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="c-topic"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Inquiry Topic
                    </label>
                    <select
                      id="c-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-orange-500"
                    >
                      <option value="Customs Clearance & Imports">Customs Clearance &amp; Imports</option>
                      <option value="Exports & Documentation">Exports &amp; Documentation</option>
                      <option value="Freight Forwarding">Freight Forwarding</option>
                      <option value="Warehousing & Storage">Warehousing &amp; Storage</option>
                      <option value="Transportation & Haulage">Transportation &amp; Haulage</option>
                      <option value="General Inquiry">General Inquiry</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="c-message"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="c-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your shipment details, terminal, or question..."
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>

                <div className="pt-1 flex justify-end">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#D9530F] hover:bg-[#C2450A] rounded-full transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>Send Message</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
