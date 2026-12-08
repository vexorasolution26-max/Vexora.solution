import { company, services } from '../data/content';
import { useInView } from '../hooks/useInView';
import { Brand, Icon, focusRing } from './Icons';
import { CircularAction } from './Interactive';
import { navItems } from './Navbar';

export function Footer() {
  const { ref, visible } = useInView(0.15);

  return (
    <footer className="border-t border-white/10 bg-[#121313] text-white">
      {/* Studio CTA Band */}
      <div className="bg-studio-grid border-b border-white/10">
        <div className="relative z-10 mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-6 px-6 py-14 lg:px-12 lg:py-16">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#9EFF00]">
              Ready when you are
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Let&apos;s build something sharp together.
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-7">
            <CircularAction label="Email Us" href={`mailto:${company.email}`} variant="lime" />
            <CircularAction
              label="Back to Top"
              href="#home"
              variant="ghost-dark"
              icon="arrow"
            />
          </div>
        </div>
      </div>

      {/* Main Editorial Footer Columns */}
      <div className="mx-auto max-w-[1320px] px-6 pb-8 pt-14 lg:px-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_1.2fr]">
          <div>
            <Brand />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#A1A1AA]">
              A Hyderabad-based digital development agency crafting fast websites, e-commerce
              platforms, and custom web applications.
            </p>
            <p className="mt-5 font-mono text-xs font-semibold tracking-[0.16em] text-[#9EFF00]">
              BUILD · INNOVATE · GROW
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white">
              Navigation
            </p>
            <nav aria-label="Footer navigation" className="mt-4 flex flex-col gap-2.5">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className={`pressable inline-flex w-fit items-center text-sm text-[#A1A1AA] hover:text-white ${focusRing}`}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white">
              Capabilities
            </p>
            <ul className="mt-4 space-y-2.5">
              {services.slice(0, 4).map((service) => (
                <li key={service.title}>
                  <a
                    href="#services"
                    className={`pressable inline-flex items-center text-sm text-[#A1A1AA] hover:text-white ${focusRing}`}
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white">
              Connect
            </p>
            <div className="mt-4 flex flex-col gap-3 text-sm text-[#A1A1AA]">
              <a
                href={`mailto:${company.email}`}
                className={`pressable inline-flex w-fit items-center gap-2 break-all hover:text-white ${focusRing}`}
              >
                <Icon name="mail" className="h-4 w-4 text-[#9EFF00]" />
                {company.email}
              </a>
              <a
                href={company.whatsapp}
                target="_blank"
                rel="noreferrer"
                className={`pressable inline-flex w-fit items-center gap-2 hover:text-white ${focusRing}`}
              >
                <Icon name="chat" className="h-4 w-4 text-[#9EFF00]" />
                WhatsApp
              </a>
              <a
                href={company.instagram}
                target="_blank"
                rel="noreferrer"
                className={`pressable inline-flex w-fit items-center gap-2 hover:text-white ${focusRing}`}
              >
                <Icon name="instagram" className="h-4 w-4 text-[#9EFF00]" />
                @vexora.solution26
              </a>
              <a
                href="tel:+917093648533"
                className={`pressable inline-flex w-fit items-center gap-2 hover:text-white ${focusRing}`}
              >
                <Icon name="phone" className="h-4 w-4 text-[#9EFF00]" />
                {company.phone}
              </a>
            </div>
          </div>
        </div>

      {/* Personalized Big & Bold VEXORA Hallmark */}
        <div ref={ref} className="mt-14 border-t border-white/10 pt-8 sm:mt-16 sm:pt-10">
          <p
            aria-hidden="true"
            style={{ willChange: 'transform, opacity' }}
            className={`select-none whitespace-nowrap text-center font-display text-[clamp(2.5rem,13vw,11.5rem)] font-extrabold leading-[0.9] tracking-[-0.03em] text-white/[0.07] transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              visible ? 'translate-y-0 scale-100 opacity-100' : 'translate-y-8 scale-95 opacity-0'
            }`}
          >
            VEX<span className="text-[#9EFF00]/25">O</span>RA
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#71717A]">
          <p>© 2026 {company.fullName}. All Rights Reserved.</p>
          <p>{company.location}</p>
        </div>
      </div>
    </footer>
  );
}
