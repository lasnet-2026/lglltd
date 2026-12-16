import { FormEvent, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Plane,
  Package,
  Truck,
  Navigation,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import {
  AIR_FREIGHT_IMAGE,
  SAMPLE_SHIPMENTS,
  ShipmentRecord,
} from '../data/logisticsData';
import ScrollReveal from './ScrollReveal';

interface TrackingPageProps {
  onBackHome: () => void;
  onGoQuote: () => void;
}

const STAGES: Array<{
  label: 'Pickup' | 'In Transit' | 'Out for Delivery' | 'Delivered';
  icon: typeof Package;
}> = [
  { label: 'Pickup', icon: Package },
  { label: 'In Transit', icon: Plane },
  { label: 'Out for Delivery', icon: Truck },
  { label: 'Delivered', icon: CheckCircle2 },
];

export default function TrackingSection({ onBackHome, onGoQuote }: TrackingPageProps) {
  const [query, setQuery] = useState('LG-884920');
  const [activeShipment, setActiveShipment] = useState<ShipmentRecord | null>(
    SAMPLE_SHIPMENTS['LG-884920']
  );
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [imgError, setImgError] = useState(false);

  const handleTrack = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = query.trim().toUpperCase();
    if (!cleaned) {
      setErrorMsg('Please enter a tracking number (e.g., LG-884920).');
      return;
    }
    const found = SAMPLE_SHIPMENTS[cleaned];
    if (!found) {
      setErrorMsg(
        `No shipment found for "${cleaned}". Try sample IDs: LG-884920, LG-310455, or LG-772190.`
      );
      setActiveShipment(null);
      return;
    }
    setErrorMsg(null);
    setActiveShipment(found);
  };

  const selectSample = (id: string) => {
    setQuery(id);
    setErrorMsg(null);
    setActiveShipment(SAMPLE_SHIPMENTS[id]);
  };

  return (
    <div className="bg-slate-50">
      {/* Dark Header Band for Transparent Navbar Contrast */}
      <div className="bg-[#081B2B] text-white pt-28 pb-14 border-b border-white/10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-2 text-xs font-medium text-slate-300 hover:text-white mb-5 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Home</span>
            </button>

            <p className="text-sm font-semibold text-orange-400 mb-2">Track Your Shipment</p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-balance">
              Real-Time Tracking <span className="text-orange-400">Made Easy</span>
            </h1>
            <p className="text-slate-300 text-base mt-3 max-w-xl leading-relaxed">
              Enter your Lionsgate Air Waybill or Container ID to view live port clearance,
              transit checkpoints, and estimated delivery windows.
            </p>
          </div>

          <button
            type="button"
            onClick={onGoQuote}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#D9530F] hover:bg-[#C2450A] rounded-full whitespace-nowrap shrink-0 cursor-pointer self-start md:self-auto"
          >
            <span>Need a New Shipment Quote?</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Main Tracking Workspace */}
      <section id="tracking" className="py-14 lg:py-16 border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Cargo Plane Visual */}
            <ScrollReveal delay={0.08} yOffset={24} className="lg:col-span-5 min-h-[320px]">
              <div className="relative h-full w-full rounded-2xl overflow-hidden bg-[#081B2B] border border-slate-200">
                {!imgError ? (
                  <img
                    src={AIR_FREIGHT_IMAGE}
                    alt="Cargo freighter aircraft climbing above shipping containers"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full h-full lg:h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center text-slate-300 p-8">
                    <Plane className="w-12 h-12 text-orange-400 mb-3" />
                    <span className="font-display text-lg font-semibold">Live Cargo Telemetry</span>
                  </div>
                )}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#081B2B]/80 via-transparent to-transparent"
                />
                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <p className="text-xs text-orange-300 font-medium">24/7 Cargo Visibility</p>
                  <p className="font-display text-lg font-bold mt-0.5">
                    End-to-End Milestone Telemetry
                  </p>
                </div>
              </div>
            </ScrollReveal>

            {/* Right Live Tracking Card */}
            <ScrollReveal delay={0.22} yOffset={24} className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <h2 className="font-display text-2xl font-bold text-slate-900 tracking-tight">
                  Shipment Lookup
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  Search by Waybill, Container Reference, or sample ID below.
                </p>

                {/* Search Bar */}
                <form onSubmit={handleTrack} className="mt-5 flex flex-col sm:flex-row gap-3">
                  <label htmlFor="tracking-input" className="sr-only">
                    Tracking Number
                  </label>
                  <input
                    id="tracking-input"
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Enter Tracking Number (e.g. LG-884920)"
                    className="flex-1 min-w-0 px-4 py-3 text-sm font-mono text-slate-900 bg-slate-50 border border-slate-300 rounded-full focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#D9530F] hover:bg-[#C2450A] rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
                  >
                    <span>Track Now</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>

                {/* Sample ID Quick Selectors */}
                <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span>Try sample ID:</span>
                  {Object.keys(SAMPLE_SHIPMENTS).map((id) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => selectSample(id)}
                      className={`font-mono px-2.5 py-1 rounded-md border transition-colors cursor-pointer ${
                        query.trim().toUpperCase() === id
                          ? 'bg-orange-50 border-orange-300 text-[#D9530F] font-semibold'
                          : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      {id}
                    </button>
                  ))}
                </div>

                {/* Error State */}
                {errorMsg && (
                  <div
                    role="alert"
                    className="mt-5 p-4 rounded-xl bg-red-50 border border-red-200 flex items-start gap-3 text-sm text-red-800"
                  >
                    <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                {/* Active Shipment Results */}
                {activeShipment && (
                  <div className="mt-7 pt-6 border-t border-slate-200">
                    <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                          <span className="font-mono font-semibold text-slate-900">
                            {activeShipment.trackingId}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{activeShipment.mode}</span>
                          <span aria-hidden="true">·</span>
                          <span>{activeShipment.weight}</span>
                        </div>
                        <div className="font-display text-lg font-bold text-slate-900 mt-1 flex items-center gap-2">
                          <span>{activeShipment.origin}</span>
                          <Navigation className="w-4 h-4 text-[#D9530F] rotate-90" />
                          <span>{activeShipment.destination}</span>
                        </div>
                      </div>

                      <div className="text-left sm:text-right">
                        <span className="block text-xs text-slate-500">Estimated Arrival</span>
                        <span className="font-mono text-xs font-semibold text-slate-900 tabular-nums">
                          {activeShipment.eta}
                        </span>
                      </div>
                    </div>

                    {/* 4-Stage Milestone Stepper */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                      {STAGES.map((stage, idx) => {
                        const StageIcon = stage.icon;
                        const reached = idx <= activeShipment.currentStageIndex;
                        const isCurrent = idx === activeShipment.currentStageIndex;
                        return (
                          <div
                            key={stage.label}
                            className={`p-3 rounded-xl border ${
                              isCurrent
                                ? 'bg-orange-50/70 border-orange-300'
                                : reached
                                ? 'bg-slate-50 border-slate-200'
                                : 'bg-white border-slate-200 opacity-60'
                            }`}
                          >
                            <div className="flex items-center justify-between mb-1.5">
                              <StageIcon
                                className={`w-4 h-4 ${
                                  reached ? 'text-[#D9530F]' : 'text-slate-400'
                                }`}
                              />
                              <span className="font-mono text-[11px] text-slate-500 tabular-nums">
                                0{idx + 1}
                              </span>
                            </div>
                            <div className="text-xs font-semibold text-slate-900">
                              {stage.label}
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Latest Checkpoints */}
                    <div className="space-y-3">
                      {activeShipment.checkpoints.map((cp) => (
                        <div
                          key={`${cp.stage}-${cp.timestamp}`}
                          className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 text-xs py-2.5 border-t border-slate-100 first:border-t-0"
                        >
                          <div>
                            <span className="font-semibold text-slate-900">{cp.location}</span>
                            <p className="text-slate-600 mt-0.5">{cp.detail}</p>
                          </div>
                          <span className="font-mono text-slate-500 whitespace-nowrap shrink-0 tabular-nums">
                            {cp.timestamp}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
