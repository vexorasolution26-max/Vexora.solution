import { team } from '../data/content';
import { useInView } from '../hooks/useInView';
import { LinkedInIcon, focusRing } from './Icons';

export function Team() {
  const { ref, visible } = useInView(0.12);

  function getHiddenTransform(index: number) {
    if (index < 2) return '-translate-x-14 opacity-0';
    if (index === 2) return 'translate-y-10 opacity-0';
    return 'translate-x-14 opacity-0';
  }

  return (
    <section id="team" className="bg-studio-grid scroll-mt-20 py-16 text-white sm:py-24 lg:py-36">
      <div ref={ref} className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-12">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A1A1AA]">
              04 / The Founding Team
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              The People Behind VEXORA
            </h2>
          </div>
          <p className="text-sm text-[#A1A1AA]">Five builders. One shared vision.</p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 min-[360px]:grid-cols-2 sm:mt-14 md:grid-cols-3 lg:grid-cols-5">
          {team.map((person, index) => (
            <article
              key={person.id}
              style={{
                transitionDelay: `${index * 120}ms`,
                willChange: 'transform, opacity',
              }}
              className={`group flex h-full min-w-0 flex-col transition-all duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                visible ? 'translate-x-0 translate-y-0 opacity-100' : getHiddenTransform(index)
              }`}
            >
              {/* Portrait */}
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#1D1E1E]">
                {person.photo ? (
                  <img
                    src={person.photo}
                    alt={`Portrait of ${person.name}`}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.04]"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center font-display text-5xl font-bold text-[#9EFF00]">
                    {person.name
                      .split(' ')
                      .map((part) => part[0])
                      .join('')}
                  </div>
                )}
              </div>

              {/* Uniform 3-row Info Block */}
              <div className="mt-4 flex flex-1 flex-col">
                {/* Row 1: Member Number + Dedicated LinkedIn Icon Container */}
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-medium tabular-nums text-[#71717A]">
                    {person.id}
                  </span>
                  <a
                    href={person.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${person.name}'s LinkedIn profile`}
                    className={`pressable flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#A1A1AA] transition duration-200 hover:-translate-y-0.5 hover:border-[#0A66C2] hover:bg-[#0A66C2] hover:text-white sm:h-8 sm:w-8 ${focusRing}`}
                  >
                    <LinkedInIcon className="h-3.5 w-3.5" />
                  </a>
                </div>

                {/* Row 2: Consistent Name Container (handles 1-line and 2-line wrapping) */}
                <div className="mt-2.5 min-h-[2.75rem] sm:min-h-[3rem]">
                  <h3 className="font-display text-base font-bold leading-snug text-white sm:text-[17px]">
                    {person.name}
                  </h3>
                </div>

                {/* Row 3: Aligned Role Baseline */}
                <div className="mt-auto border-t border-white/10 pt-2.5">
                  <p className="text-xs leading-relaxed text-[#A1A1AA]">{person.role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
