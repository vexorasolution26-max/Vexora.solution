import { useEffect, useState } from 'react';
import { projects } from '../data/content';
import { CircularAction, TiltedCard } from './Interactive';

function useCountUp(target: number, decimals = 0, duration = 1200) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setValue(target);
      return;
    }

    let start = 0;
    let raf = 0;
    const step = (timestamp: number) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Number((target * eased).toFixed(decimals)));
      if (progress < 1) {
        raf = window.requestAnimationFrame(step);
      }
    };

    raf = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(raf);
  }, [target, decimals, duration]);

  return value.toFixed(decimals);
}

function HeroHanddrawnIllustration() {
  return (
    <svg
      viewBox="0 0 1440 760"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full select-none opacity-80"
    >
      <g stroke="rgba(255,255,255,0.13)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M84 188 C108 182, 168 184, 194 190 C198 224, 195 276, 190 302 C152 308, 108 306, 82 300 C78 264, 80 218, 84 188 Z" />
        <path d="M96 212 C126 210, 152 212, 178 211" />
        <path d="M98 236 C120 235, 140 236, 158 235" />
        <path d="M98 256 C128 255, 154 257, 172 256" />
        <path
          d="M174 338 C210 378, 268 386, 308 352"
          stroke="rgba(158,255,0,0.28)"
          strokeDasharray="6 6"
        />
        <path d="M298 346 L312 350 L306 364" stroke="rgba(158,255,0,0.32)" />
      </g>

      <g stroke="rgba(255,255,255,0.13)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M1226 142 C1256 122, 1304 132, 1320 166 C1334 196, 1314 238, 1278 244 C1242 250, 1212 224, 1210 192" />
        <path
          d="M1196 318 C1224 298, 1246 334, 1272 314 C1298 294, 1320 330, 1348 310"
          stroke="rgba(158,255,0,0.26)"
        />
        <path d="M1164 162 Q1172 178 1188 182 Q1172 186 1164 202 Q1156 186 1140 182 Q1156 178 1164 162 Z" />
        <path d="M1260 392 C1298 386, 1338 388, 1368 396" stroke="rgba(255,255,255,0.1)" />
      </g>

      <g stroke="rgba(158,255,0,0.2)" strokeWidth="1.5" strokeLinecap="round">
        <path d="M352 132 C340 132, 336 140, 336 154 L336 176" />
        <path d="M1088 132 C1100 132, 1104 140, 1104 154 L1104 176" />
      </g>
    </svg>
  );
}

export function Hero() {
  const featured = projects[0];
  const [scrollOffset, setScrollOffset] = useState(0);
  const perfMetric = useCountUp(99.4, 1, 1300);
  const growthMetric = useCountUp(142, 0, 1300);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    let frame = 0;
    const handleScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        const clamped = Math.min(window.scrollY, 500);
        setScrollOffset(clamped);
        frame = 0;
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  const slowLift = -(scrollOffset * 0.045);
  const fastLift = -(scrollOffset * 0.08);

  return (
    <section id="home" className="bg-studio-grid relative overflow-hidden pt-28 sm:pt-36 lg:pt-40">
      <HeroHanddrawnIllustration />

      <div className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-12">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="font-display text-[1.95rem] font-bold leading-[1.15] tracking-tight text-white min-[375px]:text-4xl sm:text-5xl lg:text-[4rem] lg:leading-[1.12]">
            <span className="block overflow-hidden py-1">
              <span className="hero-line-reveal inline-block">
                <span className="inline-block -rotate-1.5 rounded-xl bg-[#9EFF00] px-3 py-0.5 text-[#111111] sm:px-4 sm:py-1">
                  VEXORA
                </span>{' '}
                <span>Studio</span>
              </span>
            </span>
            <span className="mt-1 block overflow-hidden">
              <span className="hero-line-reveal-delay block text-white">
                Hyderabad-Based Digital Agency
              </span>
            </span>
          </h1>

          <p className="hero-enter-delay-1 mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-[#A1A1AA] sm:mt-6 sm:text-lg">
            We design and engineer fast, conversion-focused websites, e-commerce experiences, and
            custom web applications that help ambitious businesses stand out and grow.
          </p>

          <div className="hero-enter-delay-2 mt-7 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 sm:mt-8">
            <CircularAction label="Start a Project" href="#contact" variant="lime" />
            <CircularAction
              label="Explore Our Work"
              href="#our-work"
              variant="ghost-dark"
              icon="chevron"
            />
          </div>
        </div>
      </div>

      {/* 4-card UI showcase: horizontal snap carousel on mobile, tilted 4-col grid on desktop */}
      <div className="hero-enter-delay-3 relative z-10 mt-14 sm:mt-16 lg:mt-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-white"
        />

        <div className="relative mx-auto max-w-[1320px] px-5 pb-8 sm:px-6 lg:px-12">
          <div className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4 lg:items-center [&::-webkit-scrollbar]:hidden">
            {/* Card 1: Real Client Project */}
            <div
              style={{ transform: `translate3d(0, ${slowLift}px, 0)`, willChange: 'transform' }}
              className="w-[82vw] shrink-0 snap-center sm:w-auto"
            >
              <TiltedCard maxTilt={4}>
                <a
                  href="#our-work"
                  className="pressable group block overflow-hidden rounded-2xl border border-black/10 bg-white p-2.5 shadow-[0_18px_40px_rgba(0,0,0,0.22)] lg:-rotate-2"
                >
                  <div className="overflow-hidden rounded-xl bg-[#f4f4f5]">
                    <img
                      src={featured.image}
                      alt={featured.imageAlt}
                      className="aspect-[4/3] w-full object-cover object-top transition duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex items-center justify-between px-2 pt-3 pb-1">
                    <div>
                      <p className="text-xs font-semibold text-[#111111]">{featured.name}</p>
                      <p className="text-[11px] text-[#6B7280]">{featured.category}</p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase text-[#111111]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#9EFF00] ring-1 ring-[#161717]" />
                      Live
                    </span>
                  </div>
                </a>
              </TiltedCard>
            </div>

            {/* Card 2: Analytics & Growth Dashboard UI */}
            <div
              style={{ transform: `translate3d(0, ${fastLift}px, 0)`, willChange: 'transform' }}
              className="w-[82vw] shrink-0 snap-center sm:w-auto"
            >
              <TiltedCard maxTilt={4}>
                <div className="rounded-2xl border border-black/10 bg-[#F8FAFC] p-4 text-[#111111] shadow-[0_18px_40px_rgba(0,0,0,0.22)] lg:translate-y-2 lg:rotate-1">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#475569]">Client Growth</span>
                    <span className="font-mono text-[11px] font-bold text-[#0F172A]">
                      +{growthMetric}%
                    </span>
                  </div>
                  <p className="mt-2 font-display text-2xl font-bold text-[#0F172A]">
                    {perfMetric}%
                  </p>
                  <p className="text-[11px] text-[#64748B]">Performance &amp; Core Web Vitals</p>
                  <div className="mt-4 flex h-20 items-end gap-2">
                    {[38, 56, 48, 72, 65, 92, 84].map((height, idx) => (
                      <div
                        key={idx}
                        style={{ height: `${height}%` }}
                        className={`flex-1 rounded-t-md ${
                          idx === 5 ? 'bg-[#161717]' : 'bg-[#CBD5E1]'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </TiltedCard>
            </div>

            {/* Card 3: Mobile Commerce Experience */}
            <div
              style={{ transform: `translate3d(0, ${slowLift}px, 0)`, willChange: 'transform' }}
              className="w-[82vw] shrink-0 snap-center sm:w-auto"
            >
              <TiltedCard maxTilt={4}>
                <div className="rounded-2xl border border-black/10 bg-[#1D4ED8] p-4 text-white shadow-[0_18px_40px_rgba(0,0,0,0.22)] lg:-translate-y-2 lg:-rotate-1">
                  <div className="flex items-center justify-between text-[11px] text-white/80">
                    <span>Mobile Commerce</span>
                    <span>UX / UI</span>
                  </div>
                  <div className="mt-4 rounded-xl bg-white p-3.5 text-[#111111]">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-[#2563EB]">
                      Checkout Flow
                    </p>
                    <p className="mt-1 font-display text-base font-bold leading-snug">
                      Fast, frictionless mobile ordering
                    </p>
                    <div className="mt-3 flex items-center justify-between border-t border-black/10 pt-2.5 text-xs font-semibold">
                      <span>Tap to Order</span>
                      <span className="font-mono text-[11px] font-bold text-[#161717]">
                        2.1s load
                      </span>
                    </div>
                  </div>
                </div>
              </TiltedCard>
            </div>

            {/* Card 4: Custom Web App / SaaS Interface */}
            <div
              style={{ transform: `translate3d(0, ${fastLift}px, 0)`, willChange: 'transform' }}
              className="w-[82vw] shrink-0 snap-center sm:w-auto"
            >
              <TiltedCard maxTilt={4}>
                <div className="rounded-2xl border border-black/10 bg-white p-4 text-[#111111] shadow-[0_18px_40px_rgba(0,0,0,0.22)] lg:rotate-2">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-[#E5E7EB]" />
                    <span className="h-2 w-2 rounded-full bg-[#E5E7EB]" />
                    <span className="h-2 w-2 rounded-full bg-[#E5E7EB]" />
                    <span className="ml-auto text-[10px] font-medium text-[#6B7280]">Web App</span>
                  </div>
                  <div className="mt-3 rounded-xl bg-[#F3F4F6] p-3">
                    <p className="text-[11px] font-semibold text-[#111111]">Custom Workflows</p>
                    <p className="mt-1 text-xs leading-relaxed text-[#4B5563]">
                      Tailored dashboards, booking portals, and internal tools built around your team.
                    </p>
                  </div>
                  <div className="mt-3 flex items-center justify-between px-1 text-[11px] font-medium text-[#374151]">
                    <span>React · TypeScript</span>
                    <span className="text-[#161717]">→</span>
                  </div>
                </div>
              </TiltedCard>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
