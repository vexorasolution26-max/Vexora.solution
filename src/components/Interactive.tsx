import { useRef, useState, type MouseEvent, type ReactNode } from 'react';
import { Icon } from './Icons';

export function TiltedCard({
  children,
  className = '',
  maxTilt = 5,
}: {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [transform, setTransform] = useState('perspective(1000px) rotateX(0deg) rotateY(0deg)');

  function handleMove(event: MouseEvent<HTMLDivElement>) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    const rx = (-py * maxTilt * 2).toFixed(2);
    const ry = (px * maxTilt * 2).toFixed(2);
    setTransform(`perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) scale3d(1.01, 1.01, 1.01)`);
  }

  function handleLeave() {
    setTransform('perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ transform, willChange: 'transform' }}
      className={`transition-transform duration-300 ease-out ${className}`}
    >
      {children}
    </div>
  );
}

export function CircularAction({
  label,
  href,
  external = false,
  variant = 'lime',
  icon = 'arrow',
  className = '',
}: {
  label: string;
  href: string;
  external?: boolean;
  variant?: 'lime' | 'dark' | 'ghost-dark' | 'ghost-light';
  icon?: string;
  className?: string;
}) {
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  function handleMove(event: MouseEvent<HTMLAnchorElement>) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - (rect.left + rect.width / 2)) * 0.12;
    const y = (event.clientY - (rect.top + rect.height / 2)) * 0.12;
    setOffset({ x, y });
  }

  function handleLeave() {
    setOffset({ x: 0, y: 0 });
  }

  const circleStyles = {
    lime: 'bg-[#9EFF00] text-[#111111] group-hover:bg-[#B4FF33]',
    dark: 'bg-[#161717] text-[#9EFF00] group-hover:bg-[#27272A]',
    'ghost-dark': 'border border-white/25 text-white group-hover:border-[#9EFF00] group-hover:text-[#9EFF00]',
    'ghost-light': 'border border-black/20 text-[#111111] group-hover:border-[#161717]',
  }[variant];

  const textStyles = {
    lime: 'text-white',
    dark: 'text-[#111111]',
    'ghost-dark': 'text-white',
    'ghost-light': 'text-[#111111]',
  }[variant];

  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noreferrer' : undefined}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ transform: `translate3d(${offset.x}px, ${offset.y}px, 0)` }}
      className={`pressable group inline-flex items-center gap-3.5 text-sm font-semibold transition-transform duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9EFF00] ${textStyles} ${className}`}
    >
      <span className="border-b border-transparent pb-0.5 transition group-hover:border-current">
        {label}
      </span>
      <span
        className={`flex h-10 w-10 items-center justify-center rounded-full transition duration-200 ${circleStyles}`}
      >
        <Icon
          name={icon}
          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      </span>
    </a>
  );
}
