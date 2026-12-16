import { FormEvent, useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Globe2,
  MapPin,
  Phone,
  ShieldCheck,
  X,
} from 'lucide-react';
import ScrollReveal from './ScrollReveal';

interface QuotePageProps {
  defaultMode?: string;
  onBackHome: () => void;
  onGoTracking: () => void;
}

export function QuotePage({
  defaultMode = 'Imports & Exports',
  onBackHome,
  onGoTracking,
}: QuotePageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [mode, setMode] = useState(defaultMode);
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [weight, setWeight] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (defaultMode) {
      setMode(defaultMode);
    }
  }, [defaultMode]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!name.trim()) {
      setError('Please enter your full name or company contact.');
      return;
    }
    if (!emailPattern.test(email.trim())) {
      setError('Please enter a valid work email address.');
      return;
    }
    if (!origin.trim() || !destination.trim()) {
      setError('Please specify both origin and destination ports or cities.');
      return;
    }

    setError(null);
    const refNum = `QT-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(refNum);
  };

  const handleReset = () => {
    setSubmittedRef(null);
    setOrigin('');
    setDestination('');
    setWeight('');
    setNotes('');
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

          <p className="text-sm font-semibold text-orange-400 mb-2">Instant Freight Desk</p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-balance">
            Request a <span className="text-orange-400">Shipping Quote</span>
          </h1>
          <p className="text-slate-300 text-base mt-3 max-w-2xl leading-relaxed">
            Submit your consignment details for custom house clearance, freight forwarding,
            warehousing, or inland transportation across Ghana and global corridors.
          </p>
        </div>
      </div>

      {/* Main Quote Workspace */}
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-14 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Quote Form Card */}
          <ScrollReveal delay={0.08} yOffset={24} className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8">
            {submittedRef ? (
              <div className="py-8 text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h2 className="font-display text-2xl font-bold text-slate-900">
                  Quote Request Logged
                </h2>
                <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                  Your <strong className="text-slate-900">{mode}</strong> routing request from{' '}
                  <strong className="text-slate-900">{origin}</strong> to{' '}
                  <strong className="text-slate-900">{destination}</strong> has been assigned
                  reference{' '}
                  <span className="font-mono font-semibold text-slate-900">{submittedRef}</span>.
                  Our Tema pricing desk will reply to {email} within 15 minutes.
                </p>
                <div className="pt-3 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-5 py-2.5 text-sm font-semibold text-white bg-[#D9530F] hover:bg-[#C2450A] rounded-full cursor-pointer"
                  >
                    Submit Another Quote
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
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <h2 className="font-display text-xl font-bold text-slate-900">
                    Consignment Details
                  </h2>
                  <p className="text-xs text-slate-500 mt-1">
                    Provide your route and cargo profile for a tailored rate schedule.
                  </p>
                </div>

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
                    <label htmlFor="q-name" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Full Name / Company
                    </label>
                    <input
                      id="q-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Kwame Mensah"
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                    />
                  </div>
                  <div>
                    <label htmlFor="q-email" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Work Email
                    </label>
                    <input
                      id="q-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="ops@company.com"
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="q-phone" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Phone Number (Optional)
                    </label>
                    <input
                      id="q-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="024 481 6490"
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                    />
                  </div>
                  <div>
                    <label htmlFor="q-mode" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Service / Freight Mode
                    </label>
                    <select
                      id="q-mode"
                      value={mode}
                      onChange={(e) => setMode(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-orange-500"
                    >
                      <option value="Imports & Exports">Imports &amp; Exports (Custom House Clearance)</option>
                      <option value="Freight Forwarding">Freight Forwarding (Sea &amp; Air)</option>
                      <option value="Transportation">Transportation &amp; Haulage</option>
                      <option value="Warehousing">Warehousing &amp; Storage</option>
                      <option value="Custom House Agency">Custom House Agency</option>
                      <option value="Port Terminal Coordination">Port Terminal Coordination</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="q-origin" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Origin City / Port
                    </label>
                    <input
                      id="q-origin"
                      type="text"
                      value={origin}
                      onChange={(e) => setOrigin(e.target.value)}
                      placeholder="Tema Port / Accra"
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                    />
                  </div>
                  <div>
                    <label htmlFor="q-dest" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Destination City / Port
                    </label>
                    <input
                      id="q-dest"
                      type="text"
                      value={destination}
                      onChange={(e) => setDestination(e.target.value)}
                      placeholder="Rotterdam, NL"
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="q-weight" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Cargo Weight / Container Spec (Optional)
                  </label>
                  <input
                    id="q-weight"
                    type="text"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    placeholder="e.g. 2x 40ft HC or 1,200 kg palletized"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>

                <div>
                  <label htmlFor="q-notes" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Additional Notes or Commodity Description (Optional)
                  </label>
                  <textarea
                    id="q-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Specify Incoterms, target sailing/flight window, or special handling needs..."
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                  <span className="text-xs text-slate-500">
                    Average response time: 15 minutes during business hours
                  </span>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#D9530F] hover:bg-[#C2450A] rounded-full cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>Submit Quote Request</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}
          </ScrollReveal>

          {/* Right Office & Direct Desk Info */}
          <ScrollReveal delay={0.22} yOffset={24} className="lg:col-span-5 space-y-5">
            <div className="bg-[#081B2B] text-white rounded-2xl p-6 sm:p-7 border border-white/10">
              <p className="text-xs font-semibold text-orange-400">Lionsgate Logistics Ltd.</p>
              <h2 className="font-display text-xl font-bold mt-1">
                Direct Operations Desk
              </h2>
              <p className="text-sm text-slate-300 mt-2 leading-relaxed">
                An accredited custom house agent working directly with all shipping lines and
                terminals in Ghana.
              </p>

              <ul className="mt-6 pt-5 border-t border-white/10 space-y-3.5 text-sm text-slate-200">
                <li className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
                  <span>TDC Tower, 3rd Floor, Tema Comm. 2</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-orange-400 shrink-0" />
                  <a href="tel:0244816490" className="tabular-nums hover:text-white">
                    024 481 6490
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Globe2 className="w-4 h-4 text-orange-400 shrink-0" />
                  <a
                    href="https://www.lionsgatelogisticsltd.com"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-white"
                  >
                    www.lionsgatelogisticsltd.com
                  </a>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-6 flex items-center justify-between gap-4">
              <div>
                <h3 className="font-display text-sm font-bold text-slate-900">
                  Already have a shipment ID?
                </h3>
                <p className="text-xs text-slate-600 mt-1">
                  Check real-time customs &amp; transit milestones on the tracking portal.
                </p>
              </div>
              <button
                type="button"
                onClick={onGoTracking}
                className="px-4 py-2 text-xs font-semibold text-[#D9530F] border border-orange-300 hover:bg-orange-50 rounded-full whitespace-nowrap shrink-0 cursor-pointer"
              >
                Track Cargo
              </button>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </div>
  );
}

interface OverviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenQuote: () => void;
}

export function OverviewModal({ isOpen, onClose, onOpenQuote }: OverviewModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="overview-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-[#081B2B] text-white rounded-2xl max-w-2xl w-full border border-white/15 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 border-b border-white/10 flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-orange-400">Operations Brief</span>
            <h2 id="overview-modal-title" className="font-display text-xl font-bold">
              How Lionsgate Connects Ghana &amp; Global Corridors
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close overview"
            className="w-9 h-9 rounded-full hover:bg-white/10 flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-white/[0.04] border border-white/10">
              <Globe2 className="w-5 h-5 text-orange-400 mb-2" />
              <div className="font-display text-sm font-bold">Unified Control Tower</div>
              <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                Ocean, air, and road telemetry consolidated into one live shipment ID.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-white/[0.04] border border-white/10">
              <ShieldCheck className="w-5 h-5 text-orange-400 mb-2" />
              <div className="font-display text-sm font-bold">Pre-Cleared Customs</div>
              <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                Electronic customs filing submitted prior to vessel or flight arrival.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-white/[0.04] border border-white/10">
              <Clock className="w-5 h-5 text-orange-400 mb-2" />
              <div className="font-display text-sm font-bold">Proactive Rerouting</div>
              <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                Automatic sea-to-air fallback allocations when port delays threaten SLAs.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <p className="text-xs text-slate-300">
              All Ghana shipping lines &amp; terminals · Accredited custom house agent
            </p>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenQuote();
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#D9530F] hover:bg-[#C2450A] rounded-full cursor-pointer"
            >
              <span>Start a Shipment</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
