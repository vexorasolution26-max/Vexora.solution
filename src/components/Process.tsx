import { processSteps } from '../data/content';
import { useInView } from '../hooks/useInView';
import { Sparkle } from './Icons';

function ProcessPreview({ step }: { step: string }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute right-0 top-6 hidden h-16 w-24 overflow-hidden rounded-xl border border-white/15 bg-[#1D1E1E] p-2.5 opacity-0 translate-y-2 rotate-3 scale-95 transition duration-300 group-hover:opacity-100 group-hover:translate-y-0 group-hover:-rotate-2 group-hover:scale-100 sm:block"
    >
      {step === '01' && (
        <div className="flex h-full flex-col justify-between">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#9EFF00]" />
            <span className="h-1.5 w-10 rounded bg-white/30" />
          </div>
          <div className="h-1.5 w-full rounded bg-white/15" />
          <div className="h-1.5 w-2/3 rounded bg-white/15" />
        </div>
      )}
      {step === '02' && (
        <div className="grid h-full grid-cols-3 gap-1">
          <div className="rounded bg-[#9EFF00]/80" />
          <div className="rounded bg-white/20" />
          <div className="rounded bg-white/20" />
          <div className="col-span-2 rounded bg-white/15" />
          <div className="rounded bg-white/30" />
        </div>
      )}
      {step === '03' && (
        <div className="flex h-full items-center justify-between gap-1.5">
          <div className="h-full w-1/2 rounded bg-white/15" />
          <div className="flex h-full w-1/2 flex-col gap-1">
            <div className="h-1/2 rounded bg-[#9EFF00]" />
            <div className="h-1/2 rounded bg-white/25" />
          </div>
        </div>
      )}
      {step === '04' && (
        <div className="flex h-full flex-col justify-center gap-1.5 font-mono text-[8px] text-[#9EFF00]">
          <span>&lt;Build /&gt;</span>
          <div className="h-1.5 w-full rounded bg-white/20" />
          <div className="h-1.5 w-3/4 rounded bg-white/35" />
        </div>
      )}
    </div>
  );
}

export function Process() {
  const { ref, visible } = useInView(0.12);

  return (
    <section
      id="process"
      className="bg-studio-grid relative scroll-mt-20 border-t-4 border-[#9EFF00] py-16 text-white sm:py-24 lg:py-36"
    >
      <div
        ref={ref}
        className={`relative z-10 mx-auto max-w-[1320px] px-5 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:px-6 lg:px-12 ${
          visible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
        }`}
      >
        <div className="relative mx-auto max-w-2xl text-center">
          <Sparkle className="mx-auto mb-4 h-5 w-5 text-white/80" />
          <h2 className="font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            How Our Design
            <br />
            Process{' '}
            <span className="inline-block -rotate-1.5 rounded-lg bg-[#9EFF00] px-3 py-0.5 text-[#111111]">
              Works
            </span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
            VEXORA follows a collaborative, structured approach to design and engineering—focused on
            understanding and solving the real needs of your business.
          </p>
        </div>

        <div className="mt-20 grid gap-x-16 gap-y-14 md:grid-cols-2">
          {processSteps.map((step, index) => (
            <article
              key={step.step}
              style={{ transitionDelay: `${index * 110}ms`, willChange: 'transform, opacity' }}
              className={`group relative border-t border-white/15 pt-8 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#9EFF00] ${
                visible
                  ? 'translate-x-0 translate-y-0 opacity-100'
                  : index % 2 === 0
                    ? '-translate-x-8 opacity-0'
                    : 'translate-x-8 opacity-0'
              }`}
            >
              <ProcessPreview step={step.step} />
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-semibold text-[#9EFF00]">{step.step}</span>
                <span className="h-px w-6 bg-white/20" />
              </div>
              <h3 className="mt-4 font-display text-2xl font-bold text-white sm:text-3xl">
                {step.title}
              </h3>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                {step.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
