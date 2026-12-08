import type { ReactNode } from 'react';

export const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9EFF00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#161717]';

export const focusRingLight =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#161717] focus-visible:ring-offset-2 focus-visible:ring-offset-white';

export function Icon({ name = 'arrow', className = '' }: { name?: string; className?: string }) {
  const paths: Record<string, ReactNode> = {
    arrow: <path d="M5 19 19 5M5 5h14v14" />,
    chevron: <path d="m7 10 5 5 5-5" />,
    code: <path d="m8 7-5 5 5 5m8-10 5 5-5 5M14 4l-4 16" />,
    bag: (
      <>
        <path d="M5 7h14l2 14H3L5 7Z" />
        <path d="M9 8V6a3 3 0 0 1 6 0v2" />
      </>
    ),
    grid: (
      <>
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
      </>
    ),
    pen: <path d="m14 4 6 6-10 10H4v-6L14 4Zm-8 9 6 6M13 5l3-3 6 6-3 3" />,
    refresh: <path d="M20 8a8 8 0 1 0 0 8M20 3v6h-6" />,
    globe: (
      <>
        <circle cx="12" cy="12" r="9" />
        <ellipse cx="12" cy="12" rx="4" ry="9" />
        <path d="M3 12h18" />
      </>
    ),
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),
    play: <path d="M8 6l10 6-10 6V6z" />,
    chat: (
      <>
        <path d="M21 11.5a9 9 0 0 1-13 8L3 21l1.5-5A9 9 0 1 1 21 11.5Z" />
        <path d="M8 7c0 5 4 9 9 9l1-3-3-1-1 1-3-3 1-1-1-3-3 1Z" />
      </>
    ),
    instagram: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <path d="M17 7h.01" />
      </>
    ),
    phone: <path d="m7 3 3 5-2 2a15 15 0 0 0 6 6l2-2 5 3-2 4C10 22 2 14 3 5l4-2Z" />,
    menu: <path d="M4 8h16M4 16h16" />,
    close: <path d="m6 6 12 12M6 18 18 6" />,
  };

  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`h-5 w-5 shrink-0 ${className}`}
    >
      {paths[name] || paths.arrow}
    </svg>
  );
}

export function BrandMark({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className={`h-8 w-8 shrink-0 ${className}`}
    >
      <path d="M6 8C14 8 18 14 18 28C11 24 6 18 6 8Z" fill="#FFFFFF" />
      <path d="M30 12C23 12 19 17 19 28C26 25 30 20 30 12Z" fill="#9EFF00" />
    </svg>
  );
}

export function Brand() {
  return (
    <a href="#home" aria-label="VEXORA home" className={`inline-flex items-center gap-2.5 ${focusRing}`}>
      <BrandMark />
      <span className="font-display text-lg font-bold tracking-tight text-white">VEXORA</span>
    </a>
  );
}

export function LinkedInIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={`h-4 w-4 shrink-0 ${className}`}
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

export function Sparkle({ className = 'text-white' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={`h-5 w-5 shrink-0 ${className}`}
    >
      <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" />
    </svg>
  );
}
