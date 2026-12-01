import { useState, useMemo } from 'react';
import { Landmark, Zap, Building2, ShieldCheck, CheckCircle2, Grid, Sparkles, SlidersHorizontal } from 'lucide-react';

const base = '/images/clients-logos/';

const allClients = [
  // Government & PSUs
  { name: 'National High Speed Rail Corp (NHSRCL)', file: 'nhsrcl.jpg', sector: 'gov', sectorLabel: 'Govt & Infrastructure' },
  { name: 'Ministry of Textiles', file: 'ministry-of-textiles.png', sector: 'gov', sectorLabel: 'Union Ministry' },
  { name: 'Department of Posts (India Post)', file: 'department-of-posts.png', sector: 'gov', sectorLabel: 'Government PSU' },
  { name: 'Prasar Bharati', file: 'prasar-bharati.png', sector: 'gov', sectorLabel: 'Public Broadcasting' },
  { name: 'NPCIL (Nuclear Power Corp)', file: 'npcil.gif', sector: 'gov', sectorLabel: 'Nuclear Energy PSU' },
  { name: 'Ministry of Rural Development', file: 'ministry-of-rural-development.webp', sector: 'gov', sectorLabel: 'Union Ministry' },
  { name: 'National Highways Authority (NHAI)', file: 'nhai.png', sector: 'gov', sectorLabel: 'Transit Infrastructure' },
  { name: 'Income Tax Appellate Tribunal', file: 'income-tax-appellate-tribunal.png', sector: 'gov', sectorLabel: 'Judicial Tribunal' },
  { name: 'Indian Coast Guard', file: 'indian-coast-guard.png', sector: 'gov', sectorLabel: 'Defense & Maritime' },
  { name: 'Enforcement Directorate (ED)', file: 'enforcement-directorate.png', sector: 'gov', sectorLabel: 'Law Enforcement' },
  { name: 'CBIC (Central Board of Indirect Taxes)', file: 'cbic.webp', sector: 'gov', sectorLabel: 'Revenue Service' },
  { name: 'Railway Protection Force (RPF)', file: 'rpf.png', sector: 'gov', sectorLabel: 'Indian Railways' },
  { name: 'Gujarat Police, Surat Commissionerate', file: 'gujarat-police-surat.jpg', sector: 'gov', sectorLabel: 'State Police HQ' },
  { name: 'All India Radio (Akashvani)', file: 'all-india-radio.png', sector: 'gov', sectorLabel: 'Public Broadcasting' },
  { name: 'Doordarshan', file: 'doordarshan.jpg', sector: 'gov', sectorLabel: 'National Network' },
  { name: 'Airports Authority of India (AAI)', file: 'airports-authority-of-india.png', sector: 'gov', sectorLabel: 'Aviation Infrastructure' },
  { name: 'Air India', file: 'air-india.png', sector: 'gov', sectorLabel: 'National Aviation' },
  { name: 'Navodaya Vidyalaya Samiti', file: 'navodaya-vidyalaya-samiti.png', sector: 'gov', sectorLabel: 'Autonomous Body' },
  { name: 'Gujarat Housing Board (GHB)', file: 'ghb.png', sector: 'gov', sectorLabel: 'Civic Authority' },
  { name: 'Thane Municipal Corp (TMC)', file: 'tmc.png', sector: 'gov', sectorLabel: 'Municipal Authority' },

  // Energy, Heavy Industry & Conglomerates
  { name: 'Reliance Industries Limited', file: 'reliance-industries.png', sector: 'energy', sectorLabel: 'Fortune 500 Energy' },
  { name: 'Larsen & Toubro (L&T)', file: 'larsen-toubro.png', sector: 'energy', sectorLabel: 'Engineering Conglomerate' },
  { name: 'ONGC', file: 'ongc.png', sector: 'energy', sectorLabel: 'Maharatna Energy PSU' },
  { name: 'NTPC Limited', file: 'ntpc.webp', sector: 'energy', sectorLabel: 'Power Generation' },
  { name: 'Indian Oil (IOCL)', file: 'indian-oil.png', sector: 'energy', sectorLabel: 'Maharatna PSU' },
  { name: 'Bharat Petroleum (BPCL)', file: 'bharat-petroleum.png', sector: 'energy', sectorLabel: 'Maharatna PSU' },
  { name: 'Hindustan Petroleum (HPCL)', file: 'hindustan-petroleum.png', sector: 'energy', sectorLabel: 'Maharatna PSU' },
  { name: 'Petronet LNG Limited', file: 'petronet-lng.png', sector: 'energy', sectorLabel: 'LNG Infrastructure' },
  { name: 'Power Grid Corp of India', file: 'powergrid.png', sector: 'energy', sectorLabel: 'National Grid PSU' },
  { name: 'GIPCL (Gujarat Industries Power)', file: 'gipcl.webp', sector: 'energy', sectorLabel: 'Power Generation' },
  { name: 'Shell Global', file: 'shell.webp', sector: 'energy', sectorLabel: 'Global Energy MNC' },
  { name: 'Grasim Industries', file: 'grasim.jpg', sector: 'energy', sectorLabel: 'Aditya Birla Group' },
  { name: 'UltraTech Cement', file: 'ultratech-cement.png', sector: 'energy', sectorLabel: 'Aditya Birla Group' },
  { name: 'Cairn Oil & Gas', file: 'cairn.webp', sector: 'energy', sectorLabel: 'Upstream Energy' },
  { name: 'thyssenkrupp', file: 'thyssenkrupp.svg', sector: 'energy', sectorLabel: 'Industrial Engineering', dark: true },
  { name: 'DP World', file: 'dp-world.png', sector: 'energy', sectorLabel: 'Global Maritime Hub' },
  { name: 'Hilti India', file: 'hilti.png', sector: 'energy', sectorLabel: 'Construction Tech' },
  { name: 'Vikram Solar', file: 'vikram-solar.jpg', sector: 'energy', sectorLabel: 'Solar Clean Energy', dark: true },
  { name: 'Thirumalai Chemicals', file: 'thirumalai-chemicals.png', sector: 'energy', sectorLabel: 'Chemical Manufacturing' },
  { name: 'Atul Ltd', file: 'atul.png', sector: 'energy', sectorLabel: 'Chemicals Conglomerate' },
  { name: 'Colourtex Industries', file: 'colourtex.png', sector: 'energy', sectorLabel: 'Specialty Chemicals' },
  { name: 'IRB Infrastructure', file: 'irb.jpg', sector: 'energy', sectorLabel: 'Highways & Tollways' },
  { name: 'ISC Projects', file: 'isc-projects.webp', sector: 'energy', sectorLabel: 'Rail & Civil Infra' },
  { name: 'Pearl Shiptrans', file: 'pearl-shiptrans.jpg', sector: 'energy', sectorLabel: 'Marine Logistics', dark: true },
  { name: 'ABG Shipyard', file: 'abg-shipyard.jpg', sector: 'energy', sectorLabel: 'Shipbuilding Yards' },
  { name: 'Stelmec Limited', file: 'stelmec.png', sector: 'energy', sectorLabel: 'Power Distribution' },

  // Banking & Financial Institutions
  { name: 'State Bank of India (SBI)', file: 'sbi.png', sector: 'bfsi', sectorLabel: 'Premier National Bank' },
  { name: 'HDFC Bank', file: 'hdfc-bank.png', sector: 'bfsi', sectorLabel: 'Private Sector Banking' },
  { name: 'Bank of Baroda', file: 'bank-of-baroda.jpg', sector: 'bfsi', sectorLabel: 'Public Sector Banking' },
  { name: 'Bank of India', file: 'bank-of-india.png', sector: 'bfsi', sectorLabel: 'Public Sector Banking' },
  { name: 'IDBI Bank', file: 'idbi-bank.png', sector: 'bfsi', sectorLabel: 'Commercial Banking' },
  { name: 'Canara Bank', file: 'canara-bank.png', sector: 'bfsi', sectorLabel: 'Public Sector Banking' },
  { name: 'Central Bank of India', file: 'central-bank-of-india.png', sector: 'bfsi', sectorLabel: 'Public Sector Banking' },
  { name: 'Vijaya Bank', file: 'vijaya-bank.png', sector: 'bfsi', sectorLabel: 'Commercial Banking' },
  { name: 'Manappuram Finance', file: 'manappuram-finance.jpg', sector: 'bfsi', sectorLabel: 'NBFC Network' },

  // Healthcare, Academic & Enterprise
  { name: 'D-Mart (Avenue Supermarts)', file: 'dmart.png', sector: 'corp', sectorLabel: 'Retail Enterprise' },
  { name: 'Tristar Hospitals', file: 'tristar-hospitals.jpg', sector: 'corp', sectorLabel: 'Healthcare Network' },
  { name: 'RN Laboratories', file: 'rn-laboratories.jpg', sector: 'corp', sectorLabel: 'Pharmaceuticals' },
  { name: 'Kamdhenu University', file: 'kamdhenu-veterinary-college.png', sector: 'corp', sectorLabel: 'State University' },
  { name: 'NIFT (National Institute of Fashion)', file: 'nift.png', sector: 'corp', sectorLabel: 'National Institute' },
  { name: 'Veer Narmad South Gujarat University', file: 'vnsgu.jpg', sector: 'corp', sectorLabel: 'State University', dark: true },
  { name: 'S.D. Jain Modern School', file: 'sd-jain-modern-school.png', sector: 'corp', sectorLabel: 'Academic Campus' },
  { name: 'Nanavati Toyota', file: 'nanavati-toyota.png', sector: 'corp', sectorLabel: 'Automobile Dealership' },
  { name: 'Hira Motors', file: 'hira-motors.png', sector: 'corp', sectorLabel: 'Automobile Commercial' },
  { name: 'Vimal', file: 'vimal.png', sector: 'corp', sectorLabel: 'FMCG & Food Products' },
  { name: 'GIA India (Gemological Institute)', file: 'gia-india.svg', sector: 'corp', sectorLabel: 'Global Certification' },
  { name: 'Beacon Group', file: 'beacon-group.webp', sector: 'corp', sectorLabel: 'Corporate Management' },
  { name: 'Shiva Caterers & Hospitality', file: 'shiva-caterers.png', sector: 'corp', sectorLabel: 'Hospitality & Commercial' },
  { name: 'Om Textiles', file: 'om-textiles.png', sector: 'corp', sectorLabel: 'Textile Manufacturing' },
  { name: 'Diatech', file: 'diatech.jpg', sector: 'corp', sectorLabel: 'Precision Tools', dark: true },
  { name: 'Blue Bird', file: 'blue-bird.png', sector: 'corp', sectorLabel: 'Consumer Products' },
];

const sectorTabs = [
  { id: 'all', label: 'All Institutions', icon: Sparkles, count: allClients.length },
  { id: 'gov', label: 'Government & PSUs', icon: Landmark, count: allClients.filter((c) => c.sector === 'gov').length },
  { id: 'energy', label: 'Energy & Infrastructure', icon: Zap, count: allClients.filter((c) => c.sector === 'energy').length },
  { id: 'bfsi', label: 'Banking & Financial', icon: ShieldCheck, count: allClients.filter((c) => c.sector === 'bfsi').length },
  { id: 'corp', label: 'Healthcare & Enterprise', icon: Building2, count: allClients.filter((c) => c.sector === 'corp').length },
];

function LogoTile({ client, isGridView = false }) {
  return (
    <div
      className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border transition-all duration-300 ${
        isGridView
          ? 'p-4 bg-white border-stone-200/90 hover:border-emerald-500/60 hover:shadow-xl hover:-translate-y-1'
          : 'shrink-0 w-52 sm:w-60 p-4 bg-white/95 border-stone-200/80 hover:border-emerald-500/60 hover:shadow-xl hover:bg-white hover:-translate-y-1'
      } ${client.dark ? 'bg-[#06221A] border-emerald-900/60' : ''}`}
    >
      {/* Top Sector Indicator */}
      <div className="flex items-center justify-between gap-1 mb-2.5">
        <span
          className={`text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
            client.dark
              ? 'bg-emerald-950/80 text-emerald-300 border border-emerald-500/30'
              : 'bg-emerald-50 text-emerald-800 border border-emerald-100'
          }`}
        >
          {client.sectorLabel}
        </span>
        <CheckCircle2
          className={`h-3 w-3 shrink-0 ${
            client.dark ? 'text-emerald-400' : 'text-emerald-600'
          } opacity-70 group-hover:opacity-100 transition-opacity`}
        />
      </div>

      {/* Logo Container with Optical Baseline */}
      <div
        className={`h-20 sm:h-22 w-full flex items-center justify-center p-2.5 rounded-xl transition-transform duration-300 group-hover:scale-105 ${
          client.dark ? 'bg-[#041B14]' : 'bg-[#FAFCF9]'
        }`}
      >
        <img
          src={base + client.file}
          alt={client.name}
          loading="lazy"
          className="max-h-full max-w-full object-contain filter transition-all duration-300"
        />
      </div>

      {/* Full Official Title */}
      <div className="mt-3 pt-2.5 border-t border-stone-100">
        <div
          title={client.name}
          className={`truncate text-xs font-semibold tracking-tight transition-colors ${
            client.dark
              ? 'text-white group-hover:text-emerald-300'
              : 'text-[#0D3B2E] group-hover:text-emerald-700'
          }`}
        >
          {client.name}
        </div>
        <div className="text-[10px] text-stone-500 mt-0.5 flex items-center gap-1">
          <span className="h-1 w-1 rounded-full bg-emerald-500" />
          <span>Verified Turnkey Handover</span>
        </div>
      </div>
    </div>
  );
}

function MarqueeRow({ items, reverse = false, speed = '60s' }) {
  const loop = [...items, ...items];
  return (
    <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
      <div
        className={`flex gap-4 sm:gap-5 w-max py-2 ${
          reverse ? 'animate-marquee-reverse' : 'animate-marquee-forward'
        }`}
        style={{ animationDuration: speed }}
      >
        {loop.map((client, idx) => (
          <LogoTile key={`${client.file}-${idx}`} client={client} />
        ))}
      </div>
    </div>
  );
}

export default function ClientLogoWall() {
  const [activeTab, setActiveTab] = useState('all');
  const [viewMode, setViewMode] = useState('ribbon'); // 'ribbon' or 'grid'

  const filteredClients = useMemo(() => {
    if (activeTab === 'all') return allClients;
    return allClients.filter((c) => c.sector === activeTab);
  }, [activeTab]);

  const half = Math.ceil(allClients.length / 2);
  const rowA = allClients.slice(0, half);
  const rowB = allClients.slice(half);

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#F5F9F6] via-[#EDF5F0] to-[#FAFCF9] py-16 sm:py-24 border-t border-stone-200/80">
      
      {/* Dynamic Keyframes for Ultra-Smooth Infinite Stream */}
      <style>{`
        @keyframes marquee-forward {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes marquee-reverse {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
        .animate-marquee-forward {
          animation: marquee-forward 65s linear infinite;
        }
        .animate-marquee-reverse {
          animation: marquee-reverse 75s linear infinite;
        }
        .animate-marquee-forward:hover,
        .animate-marquee-reverse:hover {
          animation-play-state: paused;
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-marquee-forward,
          .animate-marquee-reverse {
            animation: none;
          }
        }
      `}</style>

      {/* Ambient Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-10 h-96 w-96 rounded-full bg-emerald-400/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 left-10 h-96 w-96 rounded-full bg-emerald-600/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header Architecture */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-800/20 bg-emerald-900/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-emerald-800 mb-3 backdrop-blur-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-600 animate-pulse" />
            Institutional Track Record · 70+ National Mandates
          </div>

          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-medium tracking-tight text-[#0D3B2E] leading-tight">
            Trusted by premier institutions{' '}
            <span className="italic text-emerald-700">across India.</span>
          </h2>

          <p className="mt-3 text-sm sm:text-base text-stone-600 leading-relaxed">
            From Union Ministries and national high-speed transit secretariats to Fortune 500 energy conglomerates and public sector banks.
          </p>
        </div>

        {/* Interactive Controls Bar: Sector Filters + View Mode Toggle */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8 sm:mb-10 pb-4 border-b border-stone-200/70">
          
          {/* Sector Category Pills */}
          <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto pb-1 max-w-full touch-pan-x scrollbar-none -mx-4 px-4 sm:mx-0 sm:px-0">
            {sectorTabs.map((tab) => {
              const isActive = activeTab === tab.id;
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(tab.id);
                    if (tab.id !== 'all') {
                      setViewMode('grid');
                    }
                  }}
                  className={`cursor-pointer inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-all duration-300 shrink-0 ${
                    isActive
                      ? 'bg-[#0D3B2E] text-white shadow-md'
                      : 'bg-white hover:bg-stone-100 text-stone-700 border border-stone-200/80 shadow-2xs'
                  }`}
                >
                  <Icon className={`h-3.5 w-3.5 ${isActive ? 'text-emerald-300' : 'text-emerald-700'}`} />
                  <span>{tab.label}</span>
                  <span
                    className={`ml-1 rounded-full px-1.5 py-0.2 text-[10px] font-bold ${
                      isActive ? 'bg-white/20 text-white' : 'bg-stone-100 text-stone-600'
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* View Mode Toggle Switcher */}
          <div className="flex items-center gap-1 rounded-full bg-stone-200/70 p-1 shrink-0">
            <button
              type="button"
              onClick={() => {
                setViewMode('ribbon');
                setActiveTab('all');
              }}
              className={`cursor-pointer inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-all ${
                viewMode === 'ribbon' && activeTab === 'all'
                  ? 'bg-white text-[#0D3B2E] shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              <span>Stream</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`cursor-pointer inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-all ${
                viewMode === 'grid'
                  ? 'bg-white text-[#0D3B2E] shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              <Grid className="h-3.5 w-3.5" />
              <span>Directory</span>
            </button>
          </div>
        </div>

        {/* Content Showcase Area */}
        {viewMode === 'ribbon' && activeTab === 'all' ? (
          /* Mode 1: Dual-Stream Infinite Marquee Ribbon (No ugly square boxes!) */
          <div className="space-y-4 sm:space-y-5">
            <MarqueeRow items={rowA} speed="70s" />
            <MarqueeRow items={rowB} reverse speed="80s" />
          </div>
        ) : (
          /* Mode 2: Architectural Interactive Trust Directory Grid */
          <div className="space-y-6">
            <div className="flex items-center justify-between text-xs text-stone-600 px-1">
              <span>
                Showing <strong className="text-[#0D3B2E]">{filteredClients.length}</strong> institutional mandates
              </span>
              <button
                type="button"
                onClick={() => {
                  setActiveTab('all');
                  setViewMode('ribbon');
                }}
                className="text-emerald-700 font-semibold hover:underline cursor-pointer flex items-center gap-1"
              >
                <span>Switch to Continuous Stream</span>
                <span>→</span>
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-4">
              {filteredClients.map((client, idx) => (
                <LogoTile key={`${client.file}-${idx}`} client={client} isGridView />
              ))}
            </div>
          </div>
        )}

        {/* Bottom 4 Institutional Assurance Metrics Strip */}
        <div className="mt-14 sm:mt-16 rounded-2xl sm:rounded-3xl bg-white border border-stone-200/90 p-5 sm:p-7 shadow-xs">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 divide-y sm:divide-y-0 sm:divide-x divide-stone-200/80">
            
            <div className="flex items-center gap-3.5 pt-3 sm:pt-0">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-100/80 text-emerald-800 shrink-0 shadow-2xs">
                <Landmark className="h-5 w-5" />
              </span>
              <div>
                <div className="font-serif text-xl sm:text-2xl font-bold text-[#0D3B2E]">70+</div>
                <div className="text-[11px] font-semibold text-stone-600 uppercase tracking-wider">
                  Public &amp; Enterprise Clients
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3.5 pt-3 sm:pt-0 sm:pl-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-100/80 text-emerald-800 shrink-0 shadow-2xs">
                <ShieldCheck className="h-5 w-5" />
              </span>
              <div>
                <div className="font-serif text-xl sm:text-2xl font-bold text-[#0D3B2E]">100%</div>
                <div className="text-[11px] font-semibold text-stone-600 uppercase tracking-wider">
                  NBC Fire &amp; CPWD Compliant
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3.5 pt-3 sm:pt-0 lg:pl-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-100/80 text-emerald-800 shrink-0 shadow-2xs">
                <Zap className="h-5 w-5" />
              </span>
              <div>
                <div className="font-serif text-xl sm:text-2xl font-bold text-[#0D3B2E]">25+ Years</div>
                <div className="text-[11px] font-semibold text-stone-600 uppercase tracking-wider">
                  Unbroken Delivery Record
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3.5 pt-3 sm:pt-0 sm:pl-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-100/80 text-emerald-800 shrink-0 shadow-2xs">
                <CheckCircle2 className="h-5 w-5" />
              </span>
              <div>
                <div className="font-serif text-xl sm:text-2xl font-bold text-[#0D3B2E]">Zero</div>
                <div className="text-[11px] font-semibold text-stone-600 uppercase tracking-wider">
                  Post-Handover Snag Disputes
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
