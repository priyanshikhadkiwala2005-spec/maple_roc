import { ArrowUpRight } from 'lucide-react';
import Reveal from '../../common/Reveal';
import { projects } from '../../../data/projects';

export default function ProjectsGrid({ activeCategory }) {
  const filteredProjects =
    activeCategory === 'all'
      ? projects
      : projects.filter((p) => p.categoryGroup.includes(activeCategory));

  return (
    <section className="bg-[#FAFCF9] py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-10 sm:mb-12">
          <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-emerald-700">
            Delivered Portfolio
          </span>
          <h2 className="mt-2.5 font-serif text-3xl sm:text-4xl lg:text-5xl font-medium leading-tight tracking-tight text-[#0D3B2E] whitespace-normal lg:whitespace-nowrap [text-wrap:nowrap]">
            Rigorous execution across <span className="italic text-emerald-700">multi-sector mandates.</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-stone-500 whitespace-normal lg:whitespace-nowrap [text-wrap:nowrap]">
            Every space reflects uncompromising craft, verified engineering and single-contract delivery.
          </p>
        </Reveal>

        <div key={activeCategory} className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, i) => (
            <article
              key={project.id}
              className="animate-fade-up group relative overflow-hidden rounded-3xl bg-[#06221A] text-white shadow-lg"
              style={{ animationDelay: `${Math.min(i, 8) * 70}ms` }}
            >
              <img
                src={project.image.replace('/images/', '/images/hd/')}
                alt={project.title}
                loading="lazy"
                className={`aspect-[4/5] w-full object-cover transition-transform duration-[900ms] group-hover:scale-110`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#06221A] via-[#06221A]/40 to-transparent transition-colors duration-500 lg:group-hover:from-[#06221A]/95 lg:group-hover:via-[#06221A]/70" />
              <span className="absolute left-4 top-4 rounded-full bg-gold px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[#06221A]">{project.tag}</span>
              <div className="absolute inset-x-0 bottom-0 p-5">
                <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gold">
                  {project.sector} • {project.scope}
                </div>
                <h3 className="mt-1.5 font-serif text-lg font-semibold leading-snug sm:text-xl">{project.title}</h3>
                <div className="grid grid-rows-[1fr] transition-all duration-500 lg:grid-rows-[0fr] lg:group-hover:grid-rows-[1fr]">
                  <div className="overflow-hidden">
                    <p className="mt-2 text-xs leading-relaxed text-emerald-50/80">{project.description}</p>
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      {project.specs.map((spec) => (
                        <span key={spec} className="rounded-full border border-white/25 bg-white/10 px-2.5 py-1 text-[10px] font-medium backdrop-blur">{spec}</span>
                      ))}
                      <a href="#contact" className="ml-auto flex h-9 w-9 items-center justify-center rounded-full bg-gold text-[#06221A] transition-transform hover:rotate-45" aria-label="Project details">
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
