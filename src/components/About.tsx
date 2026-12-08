import { principles } from '../data/content';
import { useInView } from '../hooks/useInView';
import { Sparkle } from './Icons';

export function About() {
  const { ref, visible } = useInView(0.12);

  return (
    <section id="about" className="scroll-mt-20 bg-white py-16 text-[#111111] sm:py-24 lg:py-36">
      <div
        ref={ref}
        className={`mx-auto max-w-[1320px] px-5 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:px-6 lg:px-12 ${
          visible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
        }`}
      >
        <div className="grid gap-12 lg:grid-cols-2 lg:items-end lg:gap-20">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#52525B]">
              <Sparkle className="h-4 w-4 text-[#9EFF00]" />
              <span>About VEXORA</span>
            </div>
            <h2 className="font-display text-3xl font-bold leading-[1.12] tracking-tight text-[#111111] sm:text-4xl lg:text-5xl">
              Digital thinkers.
              <br />
              Small studios build awesome design.
            </h2>
          </div>

          <div className="space-y-4 text-base leading-relaxed text-[#52525B]">
            <p>
              VEXORA is a digital development agency in Hyderabad built around clarity, craft, and
              modern engineering. Founded by five builders from Malla Reddy University, our tight
              team lets us stay nimble, direct, and deeply invested in every product we ship.
            </p>
            <p>
              Great digital products start with understanding your customers—not just writing code.
            </p>
          </div>
        </div>

        <div className="mt-20 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {principles.map((item, index) => (
            <div
              key={item.title}
              style={{ transitionDelay: `${index * 100}ms`, willChange: 'transform, opacity' }}
              className={`border-t border-[#E4E4E7] pt-6 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                visible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
              }`}
            >
              <span className="font-mono text-xs font-bold text-[#71717A]">0{index + 1}</span>
              <h3 className="mt-3 font-display text-xl font-bold text-[#111111]">{item.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#52525B]">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
