import { useState } from 'react';
import { projects } from '../data/content';
import { useInView } from '../hooks/useInView';
import { Icon, focusRingLight } from './Icons';
import { CircularAction, TiltedCard } from './Interactive';

export function Work() {
  const { ref, visible } = useInView(0.12);
  const [activeMedia, setActiveMedia] = useState<'preview' | 'reel'>('preview');
  const [reelError, setReelError] = useState(false);

  return (
    <section
      id="our-work"
      className="scroll-mt-20 border-t border-[#E4E4E7] bg-[#F5F5F4] py-16 text-[#111111] sm:py-24 lg:py-36"
    >
      <div
        ref={ref}
        className={`mx-auto max-w-[1320px] px-5 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:px-6 lg:px-12 ${
          visible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
        }`}
      >
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#52525B]">
              03 / Selected Work &amp; Launch Story
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#111111] sm:text-4xl lg:text-5xl">
              Ideas Into Reality
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#52525B]">
            Real businesses. Practical digital products built for everyday customers.
          </p>
        </div>

        <div className="mt-16 space-y-20">
          {projects.map((project, index) => (
            <article
              key={project.name}
              className="grid gap-12 border-t border-[#D4D4D8] pt-12 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-16"
            >
              {/* Left: Editorial Underline Tabs + Tilted 3D Preview / Opening Ceremony Reel */}
              <div
                style={{ willChange: 'transform, opacity' }}
                className={`min-w-0 transition-all duration-900 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  visible ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'
                }`}
              >
                <div className="mb-5 flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-[#D4D4D8]">
                  <button
                    type="button"
                    onClick={() => setActiveMedia('preview')}
                    className={`pressable relative -mb-px flex min-h-11 items-center gap-2 border-b-2 pb-2 text-xs font-semibold uppercase tracking-wider transition ${
                      activeMedia === 'preview'
                        ? 'border-[#161717] text-[#111111]'
                        : 'border-transparent text-[#71717A] hover:text-[#111111]'
                    } ${focusRingLight}`}
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${
                        activeMedia === 'preview' ? 'bg-[#9EFF00] ring-1 ring-[#161717]' : 'bg-[#D4D4D8]'
                      }`}
                    />
                    Website Preview
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setReelError(false);
                      setActiveMedia('reel');
                    }}
                    className={`pressable relative -mb-px flex min-h-11 items-center gap-2 border-b-2 pb-2 text-xs font-semibold uppercase tracking-wider transition ${
                      activeMedia === 'reel'
                        ? 'border-[#161717] text-[#111111]'
                        : 'border-transparent text-[#71717A] hover:text-[#111111]'
                    } ${focusRingLight}`}
                  >
                    <span
                      className={`flex h-5 w-5 items-center justify-center rounded-full ${
                        activeMedia === 'reel'
                          ? 'bg-[#9EFF00] text-[#111111]'
                          : 'bg-[#E4E4E7] text-[#111111]'
                      }`}
                    >
                      <Icon name="play" className="h-3 w-3" />
                    </span>
                    Opening Ceremony Reel
                  </button>
                </div>

                {activeMedia === 'preview' ? (
                  <TiltedCard maxTilt={3.5}>
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ${project.name} live website`}
                      className={`group block cursor-pointer overflow-hidden rounded-2xl border border-black/10 bg-white shadow-[0_18px_40px_rgba(0,0,0,0.08)] transition duration-300 hover:border-[#161717]/30 hover:shadow-[0_24px_50px_rgba(0,0,0,0.14)] ${focusRingLight}`}
                    >
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                        width={1583}
                        height={900}
                        loading="lazy"
                        decoding="async"
                        className="aspect-[16/10] w-full object-cover object-top transition duration-500 group-hover:scale-[1.02]"
                      />
                    </a>
                  </TiltedCard>
                ) : (
                  <div className="overflow-hidden rounded-2xl border border-black/10 bg-[#161717] text-white shadow-[0_18px_40px_rgba(0,0,0,0.12)]">
                    {!reelError ? (
                      <div className="bg-black">
                        <video
                          poster={project.image}
                          controls
                          playsInline
                          preload="metadata"
                          onError={() => setReelError(true)}
                          className="block h-auto max-h-[70vh] w-full object-contain sm:max-h-[520px]"
                        >
                          <source
                            src={`${import.meta.env.BASE_URL}videos/sln-launch-reel.mp4`}
                            type="video/mp4"
                          />
                          Your browser does not support embedded MP4 playback.
                        </video>
                      </div>
                    ) : (
                      <div className="flex aspect-[16/10] flex-col items-center justify-center p-8 text-center">
                        <p className="font-display text-lg font-bold text-white">
                          {project.launchStoryTitle}
                        </p>
                        <p className="mt-2 max-w-sm text-xs leading-relaxed text-[#A1A1AA]">
                          The launch ceremony video could not be loaded right now. Please refresh
                          the page or visit the live website.
                        </p>
                      </div>
                    )}
                    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 px-5 py-3.5 text-xs text-[#A1A1AA]">
                      <span className="font-medium text-white">{project.launchStoryTitle}</span>
                      <span>{project.launchStoryDate}</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Right: Pill-Free Editorial Case Study */}
              <div
                style={{ transitionDelay: '140ms', willChange: 'transform, opacity' }}
                className={`flex flex-col justify-center transition-all duration-900 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  visible ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'
                }`}
              >
                <div className="flex items-center gap-3 font-mono text-xs font-semibold uppercase tracking-wider">
                  <span className="inline-flex items-center gap-2 text-[#111111]">
                    <span className="h-2 w-2 rounded-full bg-[#9EFF00] ring-1 ring-[#161717]" />
                    Launched
                  </span>
                  <span className="text-[#A1A1AA]">/</span>
                  <span className="text-[#71717A]">PROJECT 0{index + 1}</span>
                </div>

                <p className="mt-6 text-xs font-semibold uppercase tracking-widest text-[#71717A]">
                  {project.category}
                </p>
                <h3 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#111111] sm:text-4xl">
                  {project.name}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-[#52525B]">
                  {project.description}
                </p>

                <dl className="mt-8 space-y-4 border-t border-[#D4D4D8] pt-6 text-sm">
                  <div>
                    <dt className="font-semibold text-[#111111]">Challenge</dt>
                    <dd className="mt-1 text-[#52525B]">{project.challenge}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-[#111111]">Solution</dt>
                    <dd className="mt-1 text-[#52525B]">{project.solution}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-[#111111]">Outcome</dt>
                    <dd className="mt-1 text-[#52525B]">{project.outcome}</dd>
                  </div>
                </dl>

                <p className="mt-7 font-mono text-xs text-[#71717A]">
                  {project.tags.join('  /  ')}
                </p>

                <div className="mt-8">
                  <CircularAction
                    label="Visit Live Website"
                    href={project.url}
                    external
                    variant="dark"
                  />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
