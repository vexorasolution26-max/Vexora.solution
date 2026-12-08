import { useEffect, useState } from 'react';
import { company } from './data/content';
import { seo } from './lib/seo';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Process } from './components/Process';
import { Services } from './components/Services';
import { Work } from './components/Work';
import { Team } from './components/Team';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Icon, focusRing } from './components/Icons';
import GlowCursor from './components/GlowCursor';

export default function App() {
  const [hideFloat, setHideFloat] = useState(false);

  useEffect(() => {
    if (seo.siteUrl) {
      const canonical = document.createElement('link');
      canonical.rel = 'canonical';
      canonical.href = seo.siteUrl;
      document.head.appendChild(canonical);
    }

    const structured = document.createElement('script');
    structured.type = 'application/ld+json';
    structured.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: company.fullName,
      description: seo.description,
      ...(seo.siteUrl ? { url: seo.siteUrl } : {}),
      email: company.email,
      telephone: company.phone,
      sameAs: [company.instagram],
      areaServed: {
        '@type': 'Place',
        name: company.location,
      },
    });
    document.head.appendChild(structured);

    const contactEl = document.getElementById('contact');
    const footerEl = document.querySelector('footer');
    const visibleTargets = new Set<Element>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visibleTargets.add(entry.target);
          else visibleTargets.delete(entry.target);
        }
        setHideFloat(visibleTargets.size > 0);
      },
      { threshold: 0.1 },
    );

    if (contactEl) observer.observe(contactEl);
    if (footerEl) observer.observe(footerEl);

    return () => {
      structured.remove();
      observer.disconnect();
    };
  }, []);

  return (
    <div className="overflow-x-clip bg-[#161717] font-sans text-white selection:bg-[#9EFF00] selection:text-[#111111]">
      <GlowCursor
        color="#9EFF00"
        secondaryColor="#3B7A00"
        intensity={1.1}
        trailWidth={3}
        linger={1.1}
        glow={1.0}
        clickBurst
        theme="dark"
        quality="high"
        className="!fixed inset-0 z-[999] pointer-events-none"
      />
      <a
        href="#main"
        className={`fixed left-4 top-4 z-[100] -translate-y-24 rounded-lg bg-[#9EFF00] px-4 py-2 text-sm font-semibold text-[#111111] focus:translate-y-0 ${focusRing}`}
      >
        Skip to content
      </a>

      <Navbar />

      <main id="main">
        <Hero />
        <About />
        <Process />
        <Services />
        <Work />
        <Team />
        <Contact />
      </main>

      <Footer />

      <a
        href={company.whatsapp}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with VEXORA on WhatsApp"
        className={`pressable fixed bottom-4 right-4 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-[#9EFF00] text-[#111111] shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-[#B4FF33] sm:bottom-6 sm:right-6 ${
          hideFloat ? 'pointer-events-none translate-y-6 opacity-0' : 'translate-y-0 opacity-100'
        } ${focusRing}`}
      >
        <Icon name="chat" className="h-5 w-5" />
      </a>
    </div>
  );
}
