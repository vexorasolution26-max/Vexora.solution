import { useRef, useState, type FormEvent } from 'react';
import { company, services } from '../data/content';
import { useInView } from '../hooks/useInView';
import { Icon, focusRing } from './Icons';

export function Contact() {
  const { ref, visible } = useInView(0.12);
  const formRef = useRef<HTMLFormElement | null>(null);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'sent' | 'error'>('idle');
  const [errorDetail, setErrorDetail] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === 'submitting') return;

    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus('submitting');
    setErrorDetail('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: String(data.get('name') ?? '').trim(),
          business: String(data.get('business') ?? '').trim(),
          email: String(data.get('email') ?? '').trim(),
          phone: String(data.get('phone') ?? '').trim(),
          service: String(data.get('service') ?? '').trim(),
          description: String(data.get('description') ?? '').trim(),
          website: String(data.get('website') ?? ''),
        }),
      });

      if (!response.ok) {
        const errBody = (await response.json().catch(() => null)) as { error?: string } | null;
        if (response.status === 400 && errBody?.error) {
          setErrorDetail(errBody.error);
        }
        setStatus('error');
        return;
      }

      setStatus('sent');
      form.reset();
    } catch {
      setStatus('error');
    }
  }

  function handleWhatsAppClick() {
    const form = formRef.current;
    if (!form) {
      window.open(company.whatsapp, '_blank', 'noopener,noreferrer');
      return;
    }

    const data = new FormData(form);
    const name = String(data.get('name') ?? '').trim();
    const business = String(data.get('business') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    const phone = String(data.get('phone') ?? '').trim();
    const service = String(data.get('service') ?? '').trim();
    const description = String(data.get('description') ?? '').trim();

    const hasDetails = Boolean(name || business || email || phone || service || description);
    const message = hasDetails
      ? `Hello VEXORA! I'd like to discuss a project.\n\nName: ${name || 'Not specified'}\nBusiness: ${business || 'Not specified'}\nEmail: ${email || 'Not specified'}\nPhone: ${phone || 'Not specified'}\nService: ${service || 'Not specified'}\n\nProject details:\n${description || 'Not specified'}`
      : `Hello VEXORA! I'd like to discuss a project.`;

    window.open(`${company.whatsapp}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  }

  const labelClass = 'flex min-w-0 flex-col gap-2 text-sm font-medium text-white';
  const inputClass = `block min-h-11 w-full rounded-xl border border-white/15 bg-[#161717] px-4 py-2.5 text-sm text-white placeholder:text-[#71717A] transition focus:border-[#9EFF00] ${focusRing}`;

  return (
    <section
      id="contact"
      className="scroll-mt-20 border-t border-white/10 bg-[#161717] py-16 text-white sm:py-24 lg:py-36"
    >
      <div
        ref={ref}
        className="mx-auto grid max-w-[1320px] gap-12 px-5 sm:gap-16 sm:px-6 lg:grid-cols-2 lg:gap-24 lg:px-12"
      >
        <div
          style={{ willChange: 'transform, opacity' }}
          className={`min-w-0 transition-all duration-900 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            visible ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'
          }`}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A1A1AA]">
            05 / Contact Us
          </p>
          <h2 className="mt-3 font-display text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl">
            Have an Idea?
            <br />
            Let&apos;s{' '}
            <span className="inline-block -rotate-1 rounded-lg bg-[#9EFF00] px-3 py-0.5 text-[#111111]">
              Build It.
            </span>
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-[#A1A1AA]">
            Starting a new business, rethinking your online presence, or planning your next digital
            product? Reach out directly by email or WhatsApp.
          </p>

          <div className="mt-10 divide-y divide-white/10 border-t border-white/10">
            {[
              {
                icon: 'mail',
                label: 'Email us',
                value: company.email,
                href: `mailto:${company.email}`,
                external: false,
              },
              {
                icon: 'chat',
                label: 'Chat on WhatsApp',
                value: company.phone,
                href: company.whatsapp,
                external: true,
              },
              {
                icon: 'instagram',
                label: 'Instagram',
                value: '@vexora.solution26',
                href: company.instagram,
                external: true,
              },
              {
                icon: 'phone',
                label: 'Call us',
                value: company.phone,
                href: 'tel:+917093648533',
                external: false,
              },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noreferrer' : undefined}
                className={`pressable group flex items-center gap-3 py-4 transition hover:text-[#9EFF00] sm:gap-4 ${focusRing}`}
              >
                <Icon name={item.icon} className="h-5 w-5 text-[#9EFF00]" />
                <span className="w-20 shrink-0 text-xs uppercase tracking-wider text-[#A1A1AA] sm:w-24">
                  {item.label}
                </span>
                <span className="min-w-0 break-all text-sm font-medium text-white group-hover:text-[#9EFF00]">
                  {item.value}
                </span>
                <Icon className="ml-auto h-4 w-4 text-[#71717A] transition group-hover:text-[#9EFF00]" />
              </a>
            ))}
          </div>

          <p className="mt-8 flex items-center gap-2 text-xs text-[#A1A1AA]">
            <Icon name="globe" className="h-4 w-4" />
            {company.location}
          </p>
        </div>

        <form
          ref={formRef}
          onSubmit={handleSubmit}
          style={{ transitionDelay: '140ms', willChange: 'transform, opacity' }}
          className={`border-t border-white/15 pt-8 transition-all duration-900 ease-[cubic-bezier(0.22,1,0.36,1)] lg:border-t-0 lg:pt-0 ${
            visible ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'
          }`}
        >
          <h3 className="font-display text-2xl font-bold tracking-tight text-white">
            Tell us what you have in mind.
          </h3>

          {/* Honeypot field for spam bots */}
          <div aria-hidden="true" className="sr-only">
            <label>
              Website
              <input name="website" type="text" tabIndex={-1} autoComplete="off" />
            </label>
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <label className={labelClass}>
              Full name
              <input
                name="name"
                type="text"
                placeholder="Your name"
                required
                minLength={2}
                maxLength={100}
                autoComplete="name"
                className={inputClass}
              />
            </label>
            <label className={labelClass}>
              Business name (optional)
              <input
                name="business"
                type="text"
                placeholder="Your business"
                maxLength={120}
                autoComplete="organization"
                className={inputClass}
              />
            </label>
            <label className={labelClass}>
              Email address
              <input
                name="email"
                type="email"
                placeholder="you@company.com"
                required
                maxLength={150}
                autoComplete="email"
                className={inputClass}
              />
            </label>
            <label className={labelClass}>
              Phone number
              <input
                name="phone"
                type="tel"
                placeholder="+91"
                required
                minLength={7}
                maxLength={30}
                autoComplete="tel"
                className={inputClass}
              />
            </label>

            <label className={`${labelClass} sm:col-span-2`}>
              Service interested in
              <span className="relative block">
                <select
                  name="service"
                  required
                  defaultValue=""
                  className={`${inputClass} appearance-none pr-11 invalid:text-[#71717A]`}
                >
                  <option value="" disabled>
                    Select a service
                  </option>
                  {services.map((service) => (
                    <option key={service.title}>{service.title}</option>
                  ))}
                  <option>Let&apos;s figure it out together</option>
                </select>
                <Icon
                  name="chevron"
                  className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A1A1AA]"
                />
              </span>
            </label>

            <label className={`${labelClass} sm:col-span-2`}>
              Project description
              <textarea
                name="description"
                required
                minLength={10}
                maxLength={3000}
                rows={4}
                placeholder="A little about your idea, goals, and what you're looking to build..."
                className={`${inputClass} resize-y`}
              />
            </label>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
            <button
              type="submit"
              disabled={status === 'submitting'}
              className={`pressable group inline-flex min-h-11 items-center gap-3.5 text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-60 ${focusRing}`}
            >
              <span className="border-b border-white/30 pb-0.5 transition group-hover:border-[#9EFF00]">
                {status === 'submitting' ? 'Sending Inquiry...' : 'Send Project Inquiry'}
              </span>
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#9EFF00] text-[#111111] transition group-hover:bg-[#B4FF33]">
                <Icon className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </button>

            <button
              type="button"
              onClick={handleWhatsAppClick}
              className={`pressable inline-flex min-h-11 items-center gap-2 text-sm font-medium text-[#A1A1AA] transition hover:text-white ${focusRing}`}
            >
              <Icon name="chat" className="h-4 w-4 text-[#9EFF00]" />
              WhatsApp Instead
            </button>
          </div>

          <div aria-live="polite" className="mt-4 min-h-5">
            {status === 'sent' && (
              <p className="text-xs leading-relaxed text-[#9EFF00]">
                Thank you for contacting VEXORA! Your project enquiry has been submitted
                successfully. Our team will get back to you soon.
              </p>
            )}
            {status === 'error' && (
              <p className="text-xs leading-relaxed text-red-400">
                {errorDetail ||
                  'Unable to submit your enquiry right now. Please try again or contact us through WhatsApp.'}
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
