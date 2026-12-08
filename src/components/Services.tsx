import { useState, type ReactNode } from 'react';
import { company, projects, services } from '../data/content';
import { useInView } from '../hooks/useInView';
import { Icon, focusRingLight } from './Icons';
import { CircularAction, TiltedCard } from './Interactive';

function ServiceStagePreview({ icon }: { icon: string }) {
  const featuredImage = projects[0]?.image;

  const stages: Record<string, ReactNode> = {
    code: (
      <div className="flex h-full flex-col justify-between bg-[#161717] p-6 text-white">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#9EFF00]" />
          <span className="ml-auto font-mono text-[11px] text-[#A1A1AA]">vexora.studio</span>
        </div>
        <div className="my-6 space-y-3">
          <div className="h-3 w-24 rounded bg-[#9EFF00]" />
          <div className="h-6 w-4/5 rounded bg-white/90" />
          <div className="h-3 w-2/3 rounded bg-white/25" />
        </div>
        <div className="grid grid-cols-3 gap-3">
          <div className="h-16 rounded-xl bg-white/10" />
          <div className="h-16 rounded-xl bg-white/10" />
          <div className="h-16 rounded-xl bg-[#9EFF00]/20 border border-[#9EFF00]/40" />
        </div>
      </div>
    ),
    bag: featuredImage ? (
      <img
        src={featuredImage}
        alt="E-commerce website preview"
        className="h-full w-full object-cover object-top"
      />
    ) : null,
    grid: (
      <div className="grid h-full grid-cols-2 gap-3 bg-[#F4F4F5] p-4 sm:p-6">
        <div className="rounded-xl bg-[#161717] p-3 text-white sm:p-4">
          <p className="font-mono text-[10px] text-[#9EFF00]">ACTIVE USERS</p>
          <p className="mt-2 font-display text-xl font-bold sm:text-2xl">2,480</p>
        </div>
        <div className="rounded-xl bg-[#9EFF00] p-3 text-[#111111] sm:p-4">
          <p className="font-mono text-[10px] font-bold">UPTIME</p>
          <p className="mt-2 font-display text-xl font-bold sm:text-2xl">99.9%</p>
        </div>
        <div className="col-span-2 rounded-xl border border-black/10 bg-white p-4">
          <div className="flex items-center justify-between text-xs font-semibold text-[#111111]">
            <span>Workflow Automation</span>
            <span className="font-mono text-[#71717A]">LIVE</span>
          </div>
          <div className="mt-3 h-2 w-full rounded-full bg-[#E4E4E7]">
            <div className="h-2 w-3/4 rounded-full bg-[#161717]" />
          </div>
        </div>
      </div>
    ),
    pen: (
      <div className="flex h-full flex-col justify-between bg-[#161717] p-6 text-white">
        <div className="flex items-center justify-between">
          <span className="font-mono text-xs text-[#9EFF00]">DESIGN SYSTEM</span>
          <div className="flex gap-2">
            <span className="h-5 w-5 rounded-full bg-[#9EFF00]" />
            <span className="h-5 w-5 rounded-full bg-white" />
            <span className="h-5 w-5 rounded-full border border-white/25 bg-[#161717]" />
          </div>
        </div>
        <div className="space-y-3">
          <p className="font-display text-3xl font-bold tracking-tight">Aa Bb Cc</p>
          <p className="text-xs text-[#A1A1AA]">Typography, spacing, and interactive prototypes.</p>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-white/10 bg-white/5 p-3 text-xs">Wireframes</div>
          <div className="rounded-xl border border-white/10 bg-white/5 p-3 text-xs">UI Components</div>
        </div>
      </div>
    ),
    refresh: (
      <div className="flex h-full flex-col justify-between bg-[#FAFAFA] p-6 text-[#111111]">
        <div className="flex items-center justify-between">
          <span className="font-mono text-xs font-bold text-[#52525B]">LIGHTHOUSE SCORE</span>
          <span className="font-mono text-xl font-bold text-[#161717]">99 / 100</span>
        </div>
        <div className="my-4 flex h-28 items-end gap-3">
          {[32, 48, 60, 74, 88, 99].map((val, i) => (
            <div
              key={val}
              style={{ height: `${val}%` }}
              className={`flex-1 rounded-t-lg ${i === 5 ? 'bg-[#9EFF00]' : 'bg-[#161717]/15'}`}
            />
          ))}
        </div>
        <p className="text-xs text-[#52525B]">Sub-2s mobile load &amp; clean responsive architecture.</p>
      </div>
    ),
    globe: (
      <div className="flex h-full flex-col justify-center gap-3 bg-white p-6 text-[#111111]">
        <p className="font-mono text-[11px] text-[#71717A]">https://yourbusiness.in</p>
        <p className="font-display text-xl font-bold text-[#1D4ED8]">
          Your Business — Modern Digital Storefront
        </p>
        <p className="text-xs leading-relaxed text-[#52525B]">
          Structured schema markup, semantic HTML, and fast Core Web Vitals built to rank and
          convert local &amp; national search traffic.
        </p>
      </div>
    ),
  };

  return (
    <div className="h-64 w-full overflow-hidden rounded-2xl border border-black/10 bg-white shadow-sm sm:h-72">
      {stages[icon] ?? stages.code}
    </div>
  );
}

export function Services() {
  const { ref, visible } = useInView(0.12);
  const [activeIndex, setActiveIndex] = useState(0);
  const activeService = services[activeIndex];

  return (
    <section id="services" className="scroll-mt-20 bg-white py-16 text-[#111111] sm:py-24 lg:py-36">
      <div
        ref={ref}
        className={`mx-auto max-w-[1320px] px-5 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:px-6 lg:px-12 ${
          visible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
        }`}
      >
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#52525B]">
              02 / Our Expertise
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#111111] sm:text-4xl lg:text-5xl">
              What We Build
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#52525B]">
            Digital solutions engineered to make your business credible, fast, and easy to buy from.
          </p>
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:items-start lg:gap-16">
          {/* Left: Interactive Capability Selector */}
          <div className="divide-y divide-[#E4E4E7] border-y border-[#E4E4E7]">
            {services.map((service, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={service.title}
                  type="button"
                  onMouseEnter={() => setActiveIndex(index)}
                  onClick={() => setActiveIndex(index)}
                  style={{ transitionDelay: `${index * 60}ms` }}
                  className={`group flex w-full items-center justify-between gap-4 py-5 text-left transition duration-200 ${focusRingLight}`}
                >
                  <div className="flex items-center gap-4">
                    <span
                      className={`font-mono text-xs font-semibold transition ${
                        isActive ? 'text-[#111111]' : 'text-[#A1A1AA]'
                      }`}
                    >
                      0{index + 1}
                    </span>
                    <span
                      className={`font-display text-lg font-bold transition sm:text-xl ${
                        isActive ? 'text-[#111111]' : 'text-[#52525B] group-hover:text-[#111111]'
                      }`}
                    >
                      {service.title}
                    </span>
                  </div>

                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition duration-200 ${
                      isActive
                        ? 'bg-[#9EFF00] text-[#111111]'
                        : 'bg-[#F4F4F5] text-[#71717A] group-hover:bg-[#161717] group-hover:text-white'
                    }`}
                  >
                    <Icon name={service.icon} className="h-4 w-4" />
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right: Sticky Live Preview Stage */}
          <div className="lg:sticky lg:top-28">
            <TiltedCard maxTilt={2.5}>
              <ServiceStagePreview icon={activeService.icon} />
            </TiltedCard>

            <div className="mt-7">
              <div className="flex items-center gap-3 font-mono text-xs text-[#71717A]">
                <span>0{activeIndex + 1}</span>
                <span>/</span>
                <span className="uppercase tracking-wider">{activeService.title}</span>
              </div>

              <p className="mt-3 text-base leading-relaxed text-[#52525B]">
                {activeService.description}
              </p>

              <p className="mt-5 font-mono text-xs text-[#111111]">
                {activeService.deliverables.join('  ·  ')}
              </p>

              <div className="mt-7">
                <CircularAction
                  label="Discuss this service"
                  href={`${company.whatsapp}?text=${encodeURIComponent(`Hi VEXORA, I'm interested in ${activeService.title}.`)}`}
                  external
                  variant="dark"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
