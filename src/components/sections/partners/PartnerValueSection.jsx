import { ShieldCheck, Cpu, Box, Clock, HeartHandshake } from 'lucide-react';
import Reveal from '../../common/Reveal';

const values = [
  { big: '3 Brands', title: 'Choice Across Premium Brands', description: 'Haworth, Geeken and Spacewood Office Solutions — we fulfil the majority of requirements for ready made as well as customized products, as per your choice and budget.' },
  { icon: ShieldCheck, title: 'Global Certifications', description: 'The brands carry ISO 9001, ISO 14001, ISO 45001, ISO 50001, ISO 13485, ISO 22301, ISO 27001, BIS, Green Building, BIFMA, AIOTA, GREENGUARD and GREENPRO certifications.' },
  { icon: Cpu, title: 'Integrated Interiors & Turnkey', description: 'Furniture is coordinated with civil, electrical, LAN cabling, fire safety, false ceiling and AV works — all under one contract.' },
  { icon: Box, title: 'Furniture for Every Sector', description: 'Office, home, hospital, laboratory and institutional furniture, plus appliances, audio-video, security and storage systems.' },
  { icon: Clock, title: 'Time-Bound Delivery', description: 'Single-window execution so your furniture and fitout arrive on schedule.' },
  { icon: HeartHandshake, title: 'Prompt Post-Sales Service', description: 'Responsive after-sales support for Government, SME, Corporate, Industrial and Institutional customers across India.' },
];

export default function PartnerValueSection() {
  const [lead, ...rest] = values;
  return (
    <section className="relative isolate overflow-hidden bg-[#06221A] py-20 text-white sm:py-28">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid-lines" />
        <div className="absolute -right-24 top-10 h-[26rem] w-[26rem] rounded-full bg-gold/10 blur-3xl animate-glow" />
      </div>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-12 sm:mb-16">
          <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-gold">The Partnership Advantage</span>
          <h2 className="mt-2.5 font-serif text-3xl sm:text-4xl lg:text-[44px] font-medium leading-tight tracking-tight text-white whitespace-normal lg:whitespace-nowrap [text-wrap:nowrap]">
            Why choose MapleRoc <span className="italic text-gold-gradient">for your furniture.</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-emerald-100/70 whitespace-normal lg:whitespace-nowrap [text-wrap:nowrap]">
            Single-point accountability, trusted brand partners, and zero friction between your interiors and your furniture.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-6">
          <Reveal direction="zoom" className="relative flex flex-col justify-between gap-6 overflow-hidden rounded-3xl bg-gradient-to-br from-gold to-[#059669] p-8 text-[#06221A] md:col-span-3 md:row-span-2 sm:p-10">
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[#06221A]/20 bg-[#06221A]/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#06221A]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#06221A]" />
              Authorized Brand Alliances
            </div>
            <div>
              <div className="font-serif text-6xl font-semibold sm:text-7xl">{lead.big}</div>
              <h3 className="mt-2 font-serif text-2xl font-semibold">{lead.title}</h3>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-[#06221A]/85">{lead.description}</p>
            </div>
            <div className="flex flex-wrap gap-2 pt-4 border-t border-[#06221A]/15">
              {['HAWORTH', 'SOS (Spacewood)', 'GEEKEN'].map((brand) => (
                <span key={brand} className="rounded-full bg-[#06221A]/10 px-3 py-1 text-xs font-semibold text-[#06221A]">
                  {brand}
                </span>
              ))}
            </div>
          </Reveal>
          {rest.map((v, i) => (
            <Reveal key={v.title} delay={(i + 1) * 90} className={`group rounded-3xl border border-white/15 bg-white/[0.06] p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/60 hover:bg-white/[0.12] ${i < 2 ? 'md:col-span-3' : 'md:col-span-2'}`}>
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold/15 text-gold transition-colors group-hover:bg-gold group-hover:text-[#06221A]"><v.icon className="h-5 w-5" /></span>
              <h3 className="mt-4 font-serif text-lg font-semibold">{v.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-emerald-50/70 sm:text-[13px]">{v.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
