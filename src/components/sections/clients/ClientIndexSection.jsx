import { useState } from 'react';
import { ArrowUpRight, ShieldCheck, Download, CheckCircle2, Building } from 'lucide-react';
import Reveal from '../../common/Reveal';

const spotlightClients = [
  {
    id: 'government',
    name: 'Government & Public Sector',
    acronym: 'Government',
    sector: 'Government & Public Sector',
    location: 'Pan-India',
    scope:
      'Highways, rail, nuclear and power, aviation, taxation, enforcement, broadcasting and oil & gas bodies — served with single-point accountability from first site survey to final handover.',
    scale: 'Government institutions across India',
    src: '/images/hd/image-27-office-reception-fitout.jpg',
    deliverables: [
      'NHAI, IRB, NPCIL, GIPCL, NHSRCL (Bullet Train)',
      'Airport Authority of India, Air India Ltd., Powergrid Corp.',
      'BPCL, ONGC, GAIL India Ltd., NTPC, IOCL',
    ],
    quote:
      'Our trusted client base spans government institutions, multinational corporations, financial institutions, healthcare organizations, educational bodies, and industrial enterprises.',
  },
  {
    id: 'corporate',
    name: 'Corporate & Industrial',
    acronym: 'Corporate',
    sector: 'Industry, Energy & Enterprise',
    location: 'Pan-India',
    scope:
      'Industrial, energy, engineering, manufacturing, retail and travel enterprises — served with integrated furniture, interiors and turnkey execution.',
    scale: 'Corporate & industrial enterprises',
    src: '/images/hd/image-30-blue-modular-workstations.jpg',
    deliverables: [
      'Reliance Industries Ltd., Cairn India Ltd., Adani Enterprises',
      'Larsen & Toubro Ltd., ThyssenKrupp Ind. Ltd., G.D.Waldner India Ltd.',
      'Ultratech Cement, Vikram Solar Ltd., ABG Shipyard Ltd.',
    ],
    quote:
      'From industrial plants to corporate offices, one partner delivers every solution from concept to completion.',
  },
  {
    id: 'banking',
    name: 'Banking & Finance',
    acronym: 'Banking',
    sector: 'Banks & Financial Institutions',
    location: 'Pan-India',
    scope:
      'Public sector, private and cooperative banks and finance companies — served with integrated interiors, furniture and turnkey execution.',
    scale: 'Banks & financial institutions',
    src: '/images/hd/image-4-living-lounge.jpg',
    deliverables: [
      'SBI, HDFC Bank, Bank of Baroda',
      'Canara Bank, Union Bank, Federal Bank',
      'South Indian Bank, Vijaya Bank, Mannapuram Finance, Muthoot Fincorp Ltd.',
    ],
    quote:
      'Quality, service and lasting partnerships — because your success is our success.',
  },
  {
    id: 'education',
    name: 'Education, Healthcare & Others',
    acronym: 'Institutions',
    sector: 'Education, Healthcare & Trade',
    location: 'Pan-India',
    scope:
      'Educational bodies, hospitals, research institutes and trade organizations — served with functional, safe and well-planned spaces.',
    scale: 'Institutions & enterprises',
    src: '/images/hd/image-31-large-auditorium-balcony.jpg',
    deliverables: [
      'SVNIT College, S.D. Jain International School, JNV School',
      'Ratnadeep Hospital, Tristar Hospital, Tata Memorial Centre',
      'Veer Narmad South Gujarat University, Gujarat Hira Bourse',
    ],
    quote:
      'Spaces designed with functionality, safety, and user well-being at the forefront.',
  },
];

const categories = [
  { id: 'all', label: 'All Clients' },
  { id: 'gov', label: 'Government & Public Sector' },
  { id: 'corp', label: 'Corporate & Industrial' },
  { id: 'bank', label: 'Banking & Finance' },
  { id: 'edu', label: 'Education, Healthcare & Others' },
];

const imagePool = {
  gov: [
    '/images/hd/image-27-office-reception-fitout.jpg',
    '/images/hd/image-31-large-auditorium-balcony.jpg',
    '/images/hd/image-3-conference-hall.jpg',
    '/images/hd/image-10-office-cabin.jpg',
  ],
  corp: [
    '/images/hd/image-30-blue-modular-workstations.jpg',
    '/images/hd/image-3-conference-hall.jpg',
    '/images/hd/image-27-office-reception-fitout.jpg',
    '/images/hd/image-30-blue-modular-workstations.jpg',
  ],
  bank: [
    '/images/hd/image-4-living-lounge.jpg',
    '/images/hd/image-1-meeting-room.jpg',
    '/images/hd/image-10-office-cabin.jpg',
  ],
  edu: [
    '/images/hd/image-31-large-auditorium-balcony.jpg',
    '/images/hd/image-18-clinic-lobby-reception.jpg',
    '/images/hd/image-17-hospital-reception-vitrag.jpg',
    '/images/hd/image-35-cafeteria-dining-hall.jpg',
  ],
};

const clientGroups = [
  {
    cat: 'gov',
    sector: 'Government & Public Sector',
    lines: [
      { name: 'NHAI, IRB, NPCIL, GIPCL, NHSRCL (Bullet Train)', sub: 'Infrastructure & Energy' },
      { name: 'Income Tax Office & Appellate Tribunal, Kribhco', sub: 'Taxation' },
      { name: 'Directorate of Enforcement & Revenue Intelligence', sub: 'Enforcement' },
      { name: 'Airport Authority of India, Air India Ltd., Powergrid Corp.', sub: 'Aviation & Power' },
      { name: 'Indian Coast Guard, Central Board of Excise & Customs', sub: 'Defence & Customs' },
      { name: 'Prasar Bharati, Dist. Rural Dev. Agency, Provident Fund Office', sub: 'Public Bodies' },
      { name: 'BPCL, ONGC, GAIL India Ltd., NTPC, IOCL', sub: 'Oil, Gas & Power' },
    ],
  },
  {
    cat: 'corp',
    sector: 'Corporate & Industrial',
    lines: [
      { name: 'Reliance Industries Ltd., Cairn India Ltd., Adani Enterprises', sub: 'Energy & Industry' },
      { name: 'Larsen & Toubro Ltd., ThyssenKrupp Ind. Ltd., G.D.Waldner India Ltd.', sub: 'Engineering' },
      { name: 'TCL, Nissan Bharat Rasayan, Petronet LNG', sub: 'Chemicals & Energy' },
      { name: 'HILTI Mfg. India Pvt. Ltd.', sub: 'Manufacturing' },
      { name: 'Ultratech Cement, Vikram Solar Ltd., ABG Shipyard Ltd.', sub: 'Cement, Solar & Marine' },
      { name: 'Abbott Healthcare Pvt. Ltd., Piramal Glass Ltd.', sub: 'Healthcare & Glass' },
      { name: 'Make My Trip, Avenue Supermarts Ltd., Atul Ltd.', sub: 'Travel, Retail & Chemicals' },
    ],
  },
  {
    cat: 'bank',
    sector: 'Banking & Finance',
    lines: [
      { name: 'SBI, HDFC Bank, Bank of Baroda', sub: 'Banking' },
      { name: 'Canara Bank, Union Bank, Federal Bank', sub: 'Banking' },
      { name: 'South Indian Bank, Vijaya Bank', sub: 'Banking' },
      { name: 'Mannapuram Finance', sub: 'Finance' },
      { name: 'Muthoot Fincorp Ltd.', sub: 'Finance' },
    ],
  },
  {
    cat: 'edu',
    sector: 'Education, Healthcare & Others',
    lines: [
      { name: 'SVNIT College, S.D. Jain International School', sub: 'Education' },
      { name: 'JNV School, D.P. World, Gyansadan Education Trust', sub: 'Education & Ports' },
      { name: 'Ratnadeep Hospital, Tristar Hospital', sub: 'Healthcare' },
      { name: 'Tata Memorial Centre, Institute of C.A., Colortex Industries', sub: 'Healthcare & Institutes' },
      { name: 'Laxmipaty Sarees', sub: 'Retail' },
      { name: 'Veer Narmad South Gujarat University, Gujarat Hira Bourse', sub: 'University & Trade' },
    ],
  },
];

const getInitials = (line) => {
  const first = line.split(',')[0];
  const words = first
    .split(/\s+/)
    .filter((w) => /[A-Za-z]/.test(w) && w.toLowerCase() !== 'of');
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
};

const clients = clientGroups.flatMap((group) =>
  group.lines.map((line, i) => ({
    id: `${group.cat}-${i}`,
    cat: group.cat,
    name: line.name,
    initials: getInitials(line.name),
    sector: group.sector,
    subSector: line.sub,
    src: imagePool[group.cat][i % imagePool[group.cat].length],
  }))
);

export default function ClientIndexSection() {
  const [activeSpotlight, setActiveSpotlight] = useState(0);
  const [activeTab, setActiveTab] = useState('all');

  const filteredClients =
    activeTab === 'all'
      ? clients
      : clients.filter((c) => c.cat === activeTab);

  const activeProject = spotlightClients[activeSpotlight];

  return (
    <section id="client-index" className="py-16 sm:py-24 bg-[#FAFCF9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header: Headline & Paragraph in ONE single line on desktop */}
        <Reveal className="mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200/60 text-[11px] font-semibold uppercase tracking-wider mb-2.5">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
            Our Clientele
          </div>
          <h2 className="mt-2.5 font-serif text-3xl sm:text-4xl lg:text-[44px] text-[#0D3B2E] font-medium tracking-tight whitespace-normal lg:whitespace-nowrap [text-wrap:nowrap]">
            Comprehensive client index,{' '}
            <span className="italic text-emerald-700">delivered across India.</span>
          </h2>
          <p className="mt-3 text-stone-600 text-sm sm:text-base whitespace-normal lg:whitespace-nowrap [text-wrap:nowrap]">
            Government, corporate, banking, education and healthcare clients — served with single-point accountability.
          </p>
        </Reveal>

        {/* Feature 1: Interactive Client Sector Spotlight Stage */}
        <div className="mb-16 sm:mb-20">
          {/* Spotlight Selector Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 scrollbar-none touch-pan-x">
            {spotlightClients.map((client, idx) => {
              const isActive = idx === activeSpotlight;
              return (
                <button
                  key={client.id}
                  type="button"
                  onClick={() => setActiveSpotlight(idx)}
                  className={`group flex items-center gap-2.5 px-4 sm:px-5 py-2.5 rounded-2xl text-xs sm:text-[13px] font-semibold transition-all duration-300 cursor-pointer shrink-0 border ${
                    isActive
                      ? 'bg-[#0D3B2E] text-white border-[#0D3B2E] shadow-md ring-2 ring-emerald-500/30'
                      : 'bg-white hover:bg-stone-50 text-stone-700 border-stone-200/90 hover:border-emerald-300'
                  }`}
                >
                  <span
                    className={`flex h-6 w-6 items-center justify-center rounded-lg text-[10px] font-bold font-mono ${
                      isActive ? 'bg-gold text-[#04170F]' : 'bg-stone-100 text-stone-600'
                    }`}
                  >
                    0{idx + 1}
                  </span>
                  <span>{client.acronym}</span>
                  <span
                    className={`hidden md:inline text-[11px] font-normal ${
                      isActive ? 'text-emerald-200' : 'text-stone-400'
                    }`}
                  >
                    · {client.sector.split('&')[0].trim()}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Spotlight Hero Card */}
          <div className="relative overflow-hidden rounded-3xl bg-white border border-stone-200/90 shadow-xl transition-all duration-500">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">

              {/* Left Photo Stage */}
              <div className="lg:col-span-5 relative aspect-[16/11] lg:aspect-auto min-h-[280px] sm:min-h-[360px] overflow-hidden bg-stone-100">
                <img
                  key={activeProject.id}
                  src={activeProject.src}
                  alt={activeProject.name}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent pointer-events-none" />

                {/* Top Badges */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                  <span className="flex items-center gap-1.5 rounded-full bg-[#0D3B2E]/90 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-gold backdrop-blur-md shadow-sm">
                    <span className="h-1.5 w-1.5 rounded-full bg-gold animate-pulse" />
                    Trusted Clientele
                  </span>
                  <span className="rounded-full border border-white/20 bg-black/60 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-emerald-200 backdrop-blur-md">
                    {activeProject.location.split(',')[0]}
                  </span>
                </div>

                {/* Bottom Metric Pill */}
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="rounded-2xl bg-white/95 backdrop-blur-md p-3.5 border border-white/80 shadow-md">
                    <span className="text-[10px] font-bold text-emerald-800 uppercase tracking-wider block mb-0.5">
                      Sector Coverage
                    </span>
                    <p className="text-xs sm:text-[13px] font-bold text-[#0D3B2E] leading-snug">
                      {activeProject.scale}
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Details Dossier */}
              <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-2 text-emerald-800 text-xs font-semibold uppercase tracking-wider">
                    <Building className="h-3.5 w-3.5 text-emerald-700" />
                    <span>{activeProject.sector}</span>
                  </div>

                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#0D3B2E] leading-tight mb-3">
                    {activeProject.name}
                  </h3>

                  <p className="text-stone-600 text-xs sm:text-[14px] leading-relaxed mb-6">
                    {activeProject.scope}
                  </p>

                  {/* 3 Client Groups Checklist */}
                  <div className="space-y-2.5 mb-6">
                    {activeProject.deliverables.map((item) => (
                      <div key={item} className="flex items-center gap-2.5">
                        <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                        <span className="text-xs sm:text-[13px] font-semibold text-[#0D3B2E]">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Supporting Statement */}
                  <div className="p-4 rounded-2xl bg-[#F8FAF9] border border-stone-200/80 mb-6 border-l-4 border-l-[#0D3B2E]">
                    <p className="text-stone-700 text-xs sm:text-[13px] italic leading-relaxed">
                      {activeProject.quote}
                    </p>
                  </div>
                </div>

                {/* Action Link */}
                <div className="pt-4 border-t border-stone-100 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href="#contact"
                    className="group inline-flex items-center gap-2 rounded-full bg-[#0D3B2E] px-6 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#08281E] hover:shadow-md"
                  >
                    <span>Request Client References</span>
                    <ArrowUpRight className="h-4 w-4 text-gold transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>

                  <span className="text-[11px] text-stone-500 font-medium">
                    Single-Point Accountability
                  </span>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* Feature 2: Complete Client Directory Grid with Visual Cards */}
        <div className="mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h3 className="font-serif text-2xl font-bold text-[#0D3B2E]">
                Our Clientele Directory
              </h3>
              <p className="text-xs text-stone-500 mt-1">
                Filter by sector or browse our trusted clients across India
              </p>
            </div>

            {/* Filter Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none touch-pan-x -mx-4 px-4 sm:mx-0 sm:px-0">
              {categories.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all whitespace-nowrap cursor-pointer shrink-0 border ${
                      isActive
                        ? 'bg-[#0D3B2E] text-white border-[#0D3B2E] shadow-sm'
                        : 'bg-white hover:bg-stone-100 text-stone-700 border-stone-200/90'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Visual Client Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 mb-12">
            {filteredClients.map((client) => (
              <div
                key={client.id}
                className="group flex flex-col overflow-hidden rounded-2xl sm:rounded-3xl border border-stone-200/90 bg-white shadow-xs transition-all duration-300 hover:shadow-xl hover:border-emerald-400/60 hover:-translate-y-1"
              >
                {/* Visual Thumbnail */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-stone-100">
                  <img
                    src={client.src}
                    alt={client.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

                  {/* Monogram Badge */}
                  <span className="absolute top-3 left-3 flex h-8 w-8 items-center justify-center rounded-xl bg-white/95 font-serif text-xs font-bold text-[#0D3B2E] shadow-sm backdrop-blur-xs">
                    {client.initials}
                  </span>

                  {/* Sector Pill */}
                  <span className="absolute top-3 right-3 rounded-full border border-white/20 bg-black/60 px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-emerald-200 backdrop-blur-md">
                    {client.subSector}
                  </span>
                </div>

                {/* Content Area */}
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="text-[10px] font-semibold uppercase tracking-wider text-emerald-800 mb-1">
                      {client.sector}
                    </div>

                    <h4 className="font-serif text-base sm:text-lg font-bold text-[#0D3B2E] group-hover:text-emerald-700 transition-colors leading-snug mb-2">
                      {client.name}
                    </h4>
                  </div>

                  {/* Bottom Tag */}
                  <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between text-xs">
                    <span className="flex items-center gap-1.5 text-[10px] font-bold text-emerald-800">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                      Trusted MapleRoc Client
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-emerald-700 opacity-60 group-hover:opacity-100 transition-opacity" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Feature 3: Bottom Trust & Reference Download Strip */}
        <div className="bg-gradient-to-r from-[#F8FAF9] to-[#F1F6F3] rounded-3xl p-6 sm:p-7 border border-stone-200/90 flex flex-col md:flex-row items-center justify-between gap-5 shadow-xs">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0D3B2E] text-gold shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h5 className="font-serif text-base font-bold text-[#0D3B2E]">
                Trusted Across Every Sector
              </h5>
              <p className="text-xs text-stone-600 leading-relaxed mt-0.5 max-w-2xl">
                Our trusted client base spans government institutions, multinational corporations, financial institutions, healthcare organizations, educational bodies, and industrial enterprises — a testament to the quality and reliability we consistently deliver.
              </p>
            </div>
          </div>

          <a
            href="#contact"
            className="group inline-flex items-center gap-2 px-5 py-3 rounded-full border border-stone-300 hover:border-emerald-600 bg-white hover:bg-stone-50 text-stone-900 text-xs sm:text-[13px] font-semibold whitespace-nowrap transition-all shadow-xs shrink-0"
          >
            <Download className="w-4 h-4 text-emerald-700 transition-transform group-hover:-translate-y-0.5" />
            <span>Download Reference List PDF</span>
          </a>
        </div>

      </div>
    </section>
  );
}
