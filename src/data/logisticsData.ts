export interface ServiceItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  image?: string;
  transitWindow: string;
  capacityRange: string;
  highlights: string[];
}

export interface NetworkHub {
  id: string;
  city: string;
  country: string;
  region: string;
  x: number;
  y: number;
  weeklyDepartures: string;
  transitSla: string;
  modes: string;
}

export interface IndustryItem {
  id: string;
  title: string;
  subtitle: string;
  compliance: string;
  avgOnTime: string;
  accentColor: string;
}

export interface ShipmentCheckpoint {
  stage: 'Pickup' | 'In Transit' | 'Out for Delivery' | 'Delivered';
  location: string;
  timestamp: string;
  detail: string;
}

export interface ShipmentRecord {
  trackingId: string;
  mode: 'Sea Freight' | 'Air Freight' | 'Road Freight';
  origin: string;
  destination: string;
  currentStageIndex: number; // 0..3
  carrierRef: string;
  weight: string;
  eta: string;
  checkpoints: ShipmentCheckpoint[];
}

export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  role: string;
  company: string;
  outcome: string;
  initials: string;
}

export const HERO_IMAGE = '/src/assets/images/hero_logistics_fleet_1797345327052.jpg';
export const PORT_SUNSET_IMAGE = '/src/assets/images/port_terminal_sunset_1797345330812.jpg';
export const AIR_FREIGHT_IMAGE = '/src/assets/images/service_air_freight_1797345329645.jpg';
export const SEA_FREIGHT_IMAGE = '/src/assets/images/service_sea_freight_1797345329332.jpg';
export const ROAD_FREIGHT_IMAGE = '/src/assets/images/service_road_freight_1797345329866.jpg';
export const WAREHOUSING_IMAGE = '/src/assets/images/service_warehousing_1797345330063.jpg';

export const SERVICES: ServiceItem[] = [
  {
    id: 'sea-freight',
    title: 'Imports & Exports',
    tagline: 'Accredited customs clearance across Ghana',
    description:
      'End-to-end import and export clearance working directly with all shipping lines and port terminals in Ghana.',
    image: SEA_FREIGHT_IMAGE,
    transitWindow: '24–48 Hr Terminal Clearance',
    capacityRange: '20ft / 40ft HC & Breakbulk',
    highlights: [
      'Direct coordination with all shipping lines & Ghana terminals',
      'ICUMS customs declaration, HS classification & duty release',
      'Priority port gate-out and vessel manifest processing',
    ],
  },
  {
    id: 'air-freight',
    title: 'Freight Forwarding',
    tagline: 'Global sea & air cargo coordination',
    description:
      'Seamless international ocean and air freight forwarding connecting Ghana to Europe, Asia, the Middle East, and the Americas.',
    image: AIR_FREIGHT_IMAGE,
    transitWindow: '24–72 Hr Air · 14–26 Day Sea',
    capacityRange: 'LCL, FCL & Air Charter',
    highlights: [
      'Door-to-port and port-to-door multi-modal routing',
      'Consolidated air freight via Kotoka International Airport (ACC)',
      'Full bill of lading, airway bill, and marine insurance support',
    ],
  },
  {
    id: 'road-freight',
    title: 'Transportation',
    tagline: 'Container haulage & regional delivery',
    description:
      'Dedicated GPS-monitored fleet for port drayage, nationwide distribution, and cross-border West African haulage.',
    image: ROAD_FREIGHT_IMAGE,
    transitWindow: 'Same-Day Tema-Accra Dispatch',
    capacityRange: 'Flatbed, Low-Bed & Dry Van',
    highlights: [
      'Direct Tema & Takoradi terminal container evacuation',
      'Live GPS route monitoring and scheduled bay delivery',
      'Heavy-lift and project cargo inland transportation',
    ],
  },
  {
    id: 'warehousing',
    title: 'Warehousing',
    tagline: 'Secure bonded & general storage',
    description:
      'Clean, security-monitored warehousing near Tema Port offering pallet storage, deconsolidation, and inventory dispatch.',
    image: WAREHOUSING_IMAGE,
    transitWindow: 'Same-Day Order Dispatch',
    capacityRange: 'Bonded & General Cargo Bays',
    highlights: [
      'Container stuffing, stripping, and palletized storage',
      'Real-time stock counts and barcode inventory tracking',
      'Short- and long-term commercial storage solutions',
    ],
  },
];

export const ADDITIONAL_CAPABILITIES = [
  {
    id: 'customs-clearance',
    title: 'Custom House Agency',
    detail:
      'Accredited custom house agent working directly with all shipping lines and terminals across Ghana.',
  },
  {
    id: 'supply-chain',
    title: 'Port Terminal Coordination',
    detail:
      'End-to-end documentation, terminal handling, and vessel release management at Tema and Takoradi.',
  },
];

export const NETWORK_HUBS: NetworkHub[] = [
  {
    id: 'new-york',
    city: 'New York / Newark',
    country: 'United States',
    region: 'North America East',
    x: 255,
    y: 162,
    weeklyDepartures: '42 Weekly Sailings & Flights',
    transitSla: '99.1% Schedule Adherence',
    modes: 'Sea · Air · Intermodal Rail',
  },
  {
    id: 'los-angeles',
    city: 'Los Angeles',
    country: 'United States',
    region: 'North America West',
    x: 155,
    y: 178,
    weeklyDepartures: '38 Trans-Pacific Corridors',
    transitSla: '98.7% On-Time Drayage',
    modes: 'Sea · Air · Cross-Dock',
  },
  {
    id: 'sao-paulo',
    city: 'Santos / São Paulo',
    country: 'Brazil',
    region: 'South America',
    x: 325,
    y: 300,
    weeklyDepartures: '18 Weekly Departures',
    transitSla: '98.4% Customs Release',
    modes: 'Sea · Air · Bonded Storage',
  },
  {
    id: 'rotterdam',
    city: 'Rotterdam',
    country: 'Netherlands',
    region: 'Europe Gateway',
    x: 492,
    y: 132,
    weeklyDepartures: '56 European Connections',
    transitSla: '99.4% Schedule Adherence',
    modes: 'Sea · Barge · Road Linehaul',
  },
  {
    id: 'dubai',
    city: 'Dubai (Jebel Ali)',
    country: 'UAE',
    region: 'Middle East Hub',
    x: 598,
    y: 196,
    weeklyDepartures: '48 Sea-Air Transfers',
    transitSla: '4-Hour Sea-to-Air Turnaround',
    modes: 'Sea · Air · Free Zone',
  },
  {
    id: 'tema',
    city: 'Tema / Accra',
    country: 'Ghana',
    region: 'West Africa HQ · TDC Tower',
    x: 458,
    y: 245,
    weeklyDepartures: 'All Shipping Lines & Terminals',
    transitSla: '99.4% Customs Release SLA',
    modes: 'Imports · Exports · Warehousing',
  },
  {
    id: 'singapore',
    city: 'Singapore',
    country: 'Singapore',
    region: 'ASEAN Transshipment',
    x: 722,
    y: 256,
    weeklyDepartures: '64 Feeder & Mainline Calls',
    transitSla: '99.6% Transshipment Sync',
    modes: 'Sea · Air · Cold Chain',
  },
  {
    id: 'shanghai',
    city: 'Shanghai',
    country: 'China',
    region: 'East Asia Hub',
    x: 760,
    y: 178,
    weeklyDepartures: '70 Global Mainline Calls',
    transitSla: '99.3% Port Release',
    modes: 'Sea · Air · Warehousing',
  },
];

export const INDUSTRIES: IndustryItem[] = [
  {
    id: 'ecommerce',
    title: 'E-commerce & Retail',
    subtitle: 'Omnichannel fulfillment, return logistics, and fast cross-border parcel injection.',
    compliance: 'PCI & Retail EDI Ready',
    avgOnTime: '99.4% Same-Day Dispatch',
    accentColor: '#EA580C',
  },
  {
    id: 'manufacturing',
    title: 'Manufacturing',
    subtitle: 'Raw material inbound scheduling and heavy machinery breakbulk coordination.',
    compliance: 'ISO 9001 Process Control',
    avgOnTime: '98.9% Line-Feed Reliability',
    accentColor: '#0284C7',
  },
  {
    id: 'healthcare',
    title: 'Healthcare & Pharma',
    subtitle: 'Active 2°C–8°C cold-chain lanes with continuous calibrated thermal logging.',
    compliance: 'GDP & WHO Cold-Chain',
    avgOnTime: '99.8% Thermal Integrity',
    accentColor: '#0D9488',
  },
  {
    id: 'automotive',
    title: 'Automotive',
    subtitle: 'Just-in-time aftermarket parts and Tier-1 assembly component sequencing.',
    compliance: 'IATF 16949 Aligned',
    avgOnTime: '99.5% JIT Delivery',
    accentColor: '#D97706',
  },
  {
    id: 'agriculture',
    title: 'Agriculture',
    subtitle: 'Controlled-atmosphere reefer containers and phytosanitary export clearance.',
    compliance: 'HACCP & Phytosanitary',
    avgOnTime: '98.7% Port Turnaround',
    accentColor: '#16A34A',
  },
];

export const SAMPLE_SHIPMENTS: Record<string, ShipmentRecord> = {
  'LG-884920': {
    trackingId: 'LG-884920',
    mode: 'Air Freight',
    origin: 'Tema / Accra (ACC)',
    destination: 'Rotterdam (RTM)',
    currentStageIndex: 2,
    carrierRef: 'FLT-LG409 · Cargo Charter',
    weight: '2,480 kg · 14 Pallets',
    eta: 'Dec 16, 2026 · 14:30 CET',
    checkpoints: [
      {
        stage: 'Pickup',
        location: 'Tema Comm. 2 Consolidation Warehouse, GH',
        timestamp: 'Dec 14 · 09:15 GMT',
        detail: 'Cargo sealed, pallet dimensions verified, export customs cleared.',
      },
      {
        stage: 'In Transit',
        location: 'Kotoka International Cargo Terminal (ACC), GH',
        timestamp: 'Dec 15 · 03:40 GMT',
        detail: 'Departed on main-deck freighter; export manifest verified.',
      },
      {
        stage: 'Out for Delivery',
        location: 'Schiphol / Rotterdam Distribution Corridor, NL',
        timestamp: 'Dec 15 · 11:10 CET',
        detail: 'EU import customs released; dispatched on dedicated linehaul truck.',
      },
    ],
  },
  'LG-310455': {
    trackingId: 'LG-310455',
    mode: 'Sea Freight',
    origin: 'Shanghai (CNSHA)',
    destination: 'Tema Port (GHTEM)',
    currentStageIndex: 1,
    carrierRef: 'MV Lionsgate Meridian · 40ft HC',
    weight: '18,900 kg · 1x 40ft FCL',
    eta: 'Dec 22, 2026 · 08:00 GMT',
    checkpoints: [
      {
        stage: 'Pickup',
        location: 'Yangshan Deep-Water Terminal, CN',
        timestamp: 'Dec 08 · 16:45 CST',
        detail: 'Container gated in and loaded aboard vessel bay 14.',
      },
      {
        stage: 'In Transit',
        location: 'Atlantic Ocean Route · Bound for Tema Port',
        timestamp: 'Dec 15 · 06:00 UTC',
        detail: 'Sailing on schedule; Ghana ICUMS pre-clearance documentation filed.',
      },
    ],
  },
  'LG-772190': {
    trackingId: 'LG-772190',
    mode: 'Road Freight',
    origin: 'Tema Port (GHTEM)',
    destination: 'Kumasi Depot (KMS)',
    currentStageIndex: 3,
    carrierRef: 'TRK-902 · 40ft Flatbed',
    weight: '11,240 kg · 22 Pallets',
    eta: 'Delivered Dec 15, 2026 · 07:45 GMT',
    checkpoints: [
      {
        stage: 'Pickup',
        location: 'Meridian Port Services Terminal 3, Tema',
        timestamp: 'Dec 13 · 13:20 GMT',
        detail: 'Terminal gate-out completed; customs release stamped.',
      },
      {
        stage: 'In Transit',
        location: 'Nkawkaw Highway Corridor, GH',
        timestamp: 'Dec 14 · 10:05 GMT',
        detail: 'GPS checkpoint passed; zero route deviation.',
      },
      {
        stage: 'Out for Delivery',
        location: 'Kaase Industrial Hub, Kumasi',
        timestamp: 'Dec 15 · 06:20 GMT',
        detail: 'Approaching receiving bay 4.',
      },
      {
        stage: 'Delivered',
        location: 'Ashanti Regional Distribution Center, Kumasi',
        timestamp: 'Dec 15 · 07:45 GMT',
        detail: 'Signed digital Proof of Delivery (POD) recorded at receiving dock.',
      },
    ],
  },
};

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'globaltrade',
    quote:
      'Lionsgate Logistics Ltd. cut our Tema Port customs clearance time by 38% over two quarters. Their team works seamlessly with every shipping line and terminal.',
    name: 'Sarah Mitchell',
    role: 'Operations Manager',
    company: 'GlobalTrade Co.',
    outcome: '38% faster customs clearance across 420 annual TEUs',
    initials: 'SM',
  },
  {
    id: 'nordicmed',
    quote:
      'Moving time-sensitive imports requires zero guesswork. Lionsgate Logistics Ltd. delivered 100% on-schedule release from Kotoka Cargo Terminal into our Accra depot.',
    name: 'Marcus Lindqvist',
    role: 'VP of Supply Chain',
    company: 'NordicMed Diagnostics',
    outcome: '100% cold-chain compliance over 12 months',
    initials: 'ML',
  },
  {
    id: 'westafricatrade',
    quote:
      'From freight forwarding to warehousing and inland transportation, Lionsgate Logistics Ltd. lives up to Solution Always on every single consignment.',
    name: 'Kwame Mensah',
    role: 'Logistics Director',
    company: 'GoldCoast Industrial Imports',
    outcome: '99.4% on-time Tema-to-Kumasi haulage rate',
    initials: 'KM',
  },
];
