import Reveal from '../../common/Reveal';

export default function InstitutionalTestimonialsSection() {
  const testimonials = [
    {
      id: 1,
      quote:
        'From initial consultation to final delivery and ongoing support, we maintain rigorous standards to ensure reliability, performance, and long-term value for every client.',
      author: 'Quality at the Core',
      org: 'MapleRoc',
      sector: 'Our Commitment',
    },
    {
      id: 2,
      quote:
        'We prioritize clear communication, timely delivery, and responsive support — building strong and lasting relationships that extend well beyond project completion.',
      author: 'Service Excellence',
      org: 'MapleRoc',
      sector: 'Our Commitment',
    },
    {
      id: 3,
      quote:
        'We stay updated with evolving technologies and industry best practices so that our clients always benefit from the most effective and modern solutions available.',
      author: 'Continuous Improvement',
      org: 'MapleRoc',
      sector: 'Our Commitment',
    },
  ];

  return (
    <section className="py-16 sm:py-24 bg-[#FAFCF9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header: Headline & Paragraph in ONE single line on desktop */}
        <Reveal className="mb-12 sm:mb-16">
          <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-emerald-700">
            Our Commitment
          </span>
          <h2 className="mt-2.5 font-serif text-3xl sm:text-4xl lg:text-[44px] font-medium leading-tight tracking-tight text-[#0D3B2E] whitespace-normal lg:whitespace-nowrap [text-wrap:nowrap]">
            Quality, service &amp;{' '}
            <span className="italic text-emerald-700">lasting partnerships.</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-stone-600 whitespace-normal lg:whitespace-nowrap [text-wrap:nowrap]">
            We are dedicated to delivering solutions that empower, services that support, and partnerships that last — because your success is our success.
          </p>
        </Reveal>

        {/* 3 Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7">
          {testimonials.map((item, idx) => (
            <Reveal
              key={item.id}
              delay={idx * 100}
              className="bg-white rounded-3xl border border-stone-200/90 p-7 sm:p-8 shadow-xs hover:shadow-xl hover:border-emerald-300 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-serif text-4xl text-emerald-400 font-bold leading-none">
                    &ldquo;
                  </span>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-100">
                    {item.sector}
                  </span>
                </div>
                <p className="text-stone-700 text-sm leading-relaxed mb-6 italic">
                  {item.quote}
                </p>
              </div>

              <div className="pt-4 border-t border-stone-100">
                <p className="text-xs sm:text-sm font-bold text-[#0D3B2E] leading-tight">
                  {item.author}
                </p>
                <p className="text-[11px] text-stone-500 mt-1 font-medium">
                  {item.org}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  );
}
