import { ArrowRight, ShieldCheck, Award } from 'lucide-react';
import Reveal from '../../common/Reveal';

export default function BrandGiantsSection() {
  const brands = [
    {
      id: 'haworth',
      name: 'HAWORTH',
      tag: 'Premium Workplace Furniture',
      origin: 'Headquarters: Holland, Michigan, USA · Founded 1948',
      description:
        'Haworth is a world leader in the development and manufacture of working worlds which can be integrated into any organisational structure. Its portfolio fills your space design needs.',
      features: [
        {
          title: 'Office & Social Spaces',
          text: 'From the core elements that furnish an office floorplate, to all the elements that make up Social Spaces.',
        },
        {
          title: 'Hospitality to Healthcare',
          text: 'From hospitality environments to healthcare, from the warmth of rugs to unique lighting designs that warm your space.',
        },
      ],
      advantage:
        'Genuine brand furniture sourced, specified and installed under single-point accountability, alongside your interiors and turnkey works.',
      linkText: 'Explore Haworth Ergonomic Seating & Systems',
      website: 'https://www.haworth.com',
      image: '/images/comapny/haworth.png',
      imageAlt: 'Haworth Premium Ergonomic Workplace Seating',
      pills: ['Workplace Furniture', 'Social Spaces', 'Healthcare Environments'],
      reversed: false,
    },
    {
      id: 'sos',
      name: 'SOS',
      tag: 'Spacewood Office Solutions',
      origin: 'Office, Education & Government Sector Solutions · India',
      description:
        'Spacewood Office Solutions has emerged over the last decade as a one-stop solutions provider in the business of office, education and government sector, with a comprehensive range of products for new age requirements.',
      features: [
        {
          title: 'Furniture, Seating & Storage',
          text: 'Furniture, seating, collaborative and storage solutions for offices, educational institutions and government workplaces.',
        },
        {
          title: 'Technology, Wellness & Acoustic',
          text: 'Technology, wellness and acoustic products that complement the furniture range for new age requirements.',
        },
      ],
      advantage:
        'Brand furniture sourced, specified and installed under single-point accountability, coordinated with your interiors and turnkey works.',
      linkText: 'Explore SOS Workstations & Modular Systems',
      website: 'https://www.sosoffice.in/',
      image: '/images/comapny/sos.png',
      imageAlt: 'SOS Spacewood Modern Modular Office Workstations',
      pills: ['Office & Education', 'Collaborative Hubs', 'Storage Solutions'],
      reversed: true,
    },
    {
      id: 'geeken',
      name: 'Geeken',
      tag: 'Seating Collection',
      origin: 'Commercial & Institutional Furniture Manufacturer · India',
      description:
        'Geeken has become a name that people trust over 35+ years of delivering excellence, innovation, and ergonomic ideation. Having made a humble foray into furniture with chairs, it now offers a full spectrum of furniture solutions.',
      features: [
        {
          title: 'Seating for Every Institution',
          text: 'Seating solutions for stadiums, auditoriums, schools, and other institutions.',
        },
        {
          title: 'Office, Home, Hospital & Lab',
          text: 'Modular office & home furniture, plus hospital & lab furniture and much more.',
        },
      ],
      advantage:
        'Ready made as well as customized ranges as per your choice and budget, delivered with single-point accountability.',
      linkText: 'Explore Geeken Seating Collection & Spec Sheets',
      website: 'https://geeken.in/',
      image: '/images/comapny/Geeken.png',
      imageAlt: 'Geeken Seating Collection and Modular Solutions',
      pills: ['Institutional Seating', 'Hospital & Lab Furniture', 'Modular Furniture'],
      reversed: false,
    },
  ];

  return (
    <section id="brand-giants" className="py-16 sm:py-24 bg-[#FAFCF9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header: Headline & Paragraph in ONE single line on desktop */}
        <Reveal className="mb-12 sm:mb-16">
          <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-emerald-700">
            Associate Brands
          </span>
          <h2 className="mt-2.5 font-serif text-3xl sm:text-4xl lg:text-[44px] font-medium leading-tight tracking-tight text-[#0D3B2E] whitespace-normal lg:whitespace-nowrap [text-wrap:nowrap]">
            Three trusted brands,{' '}
            <span className="italic text-emerald-700">one accountable partner.</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-stone-600 whitespace-normal lg:whitespace-nowrap [text-wrap:nowrap]">
            We are associated with SOS (Spacewood), Haworth, and Geeken for providing furniture solutions as per requirement.
          </p>
        </Reveal>

        {/* 3 Large Brand Cards */}
        <div className="space-y-12 sm:space-y-16">
          {brands.map((brand, idx) => (
            <Reveal
              key={brand.id}
              id={brand.id}
              delay={idx * 100}
              className="bg-white rounded-3xl border border-stone-200/90 shadow-md p-6 sm:p-8 lg:p-12 scroll-mt-28 transition-all duration-300 hover:shadow-xl hover:border-emerald-500/40"
            >
              <div
                className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center ${
                  brand.reversed ? 'lg:flex-row-reverse' : ''
                }`}
              >
                
                {/* Visual Image Side */}
                <div
                  className={`lg:col-span-5 ${
                    brand.reversed ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div className="group relative rounded-2xl overflow-hidden aspect-[4/3] sm:aspect-[5/4] bg-stone-100 border border-stone-200/80 shadow-md">
                    <img
                      src={brand.image}
                      alt={brand.imageAlt}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

                    {/* Bottom Feature Pills */}
                    <div className="absolute bottom-3.5 left-3.5 right-3.5 flex flex-wrap gap-1.5">
                      {brand.pills.map((pill) => (
                        <span
                          key={pill}
                          className="px-2.5 py-1 bg-white/95 backdrop-blur-md rounded-full text-[10px] sm:text-[11px] font-semibold text-[#0D3B2E] border border-white/80 shadow-xs"
                        >
                          {pill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Text & Content Side */}
                <div
                  className={`lg:col-span-7 flex flex-col justify-between ${
                    brand.reversed ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div>
                    {/* Brand Badge & Origin */}
                    <div className="flex flex-wrap items-center gap-2.5 mb-2">
                      <span className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-[#0D3B2E]">
                        {brand.name}
                      </span>
                      <span className="px-3 py-0.5 rounded-full bg-emerald-50 text-emerald-800 text-[11px] font-semibold tracking-wide border border-emerald-200/60">
                        {brand.tag}
                      </span>
                    </div>

                    <p className="text-[11px] sm:text-xs text-stone-400 font-medium mb-3">
                      {brand.origin}
                    </p>

                    <p className="text-stone-600 text-xs sm:text-[14px] leading-relaxed mb-6">
                      {brand.description}
                    </p>

                    {/* 2 Feature Boxes */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-5">
                      {brand.features.map((feat) => (
                        <div
                          key={feat.title}
                          className="p-4 rounded-2xl bg-[#F8FAF9] border border-stone-200/80 transition-colors hover:border-emerald-300"
                        >
                          <div className="flex items-center gap-1.5 mb-1.5 text-emerald-700">
                            <ShieldCheck className="w-4 h-4 text-emerald-600" />
                            <h4 className="text-xs sm:text-[13px] font-semibold text-[#0D3B2E]">
                              {feat.title}
                            </h4>
                          </div>
                          <p className="text-stone-500 text-[11px] sm:text-xs leading-relaxed">
                            {feat.text}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Green Callout Banner */}
                    <div className="p-4 rounded-2xl bg-[#F1F6F3] border border-[#D5E4DB] mb-6 flex items-start gap-3">
                      <Award className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                      <div>
                        <span className="text-xs font-bold text-[#0D3B2E] block mb-0.5">
                          The MapleRoc {brand.name} Advantage:
                        </span>
                        <p className="text-stone-700 text-xs sm:text-[13px] leading-relaxed">
                          {brand.advantage}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Action Link */}
                  <div className="pt-3 border-t border-stone-100 flex items-center justify-between">
                    <a
                      href={brand.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#0D3B2E] hover:text-emerald-700 transition-colors"
                    >
                      <span>{brand.linkText}</span>
                      <ArrowRight className="w-4 h-4 text-gold transition-transform group-hover:translate-x-1" />
                    </a>
                  </div>

                </div>

              </div>
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  );
}
