import type { ReactNode } from 'react';

export function WaLogo({ className = 'h-9 w-9' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center justify-center rounded-xl bg-wa-500 text-white shadow-glow ${className}`}>
      <svg viewBox="0 0 32 32" className="h-[62%] w-[62%]" fill="currentColor" aria-hidden="true">
        <path d="M16 3C8.82 3 3 8.82 3 16c0 2.2.58 4.36 1.68 6.27L3 29l6.9-1.8A13 13 0 0 0 16 29c7.18 0 13-5.82 13-13S23.18 3 16 3zm0 2.4A10.6 10.6 0 0 1 26.6 16 10.6 10.6 0 0 1 16 26.6c-1.86 0-3.68-.5-5.27-1.43l-.38-.22-4.1 1.07 1.1-4-.25-.4A10.5 10.5 0 0 1 5.4 16 10.6 10.6 0 0 1 16 5.4zm-3.6 5.6c-.3 0-.7.1-1.06.55-.36.45-1.4 1.37-1.4 3.34 0 1.97 1.4 3.88 1.6 4.15.2.27 2.8 4.4 6.9 5.98 3.43 1.32 4.13 1.06 4.87.98.74-.08 2.28-.93 2.6-1.83.32-.9.32-1.67.22-1.83-.1-.16-.36-.26-.78-.5-.42-.24-2.3-1.14-2.66-1.27-.36-.13-.62-.2-.9.2-.27.4-1.04 1.27-1.27 1.53-.23.27-.46.3-.88.1-.42-.2-1.78-.66-3.38-2.04-1.24-1.07-2.08-2.4-2.32-2.8-.24-.4-.02-.62.18-.82.18-.18.4-.46.6-.7.2-.23.27-.4.4-.67.13-.27.06-.5-.03-.7-.1-.2-.9-2.16-1.24-2.95-.3-.74-.6-.64-.84-.65z"/>
      </svg>
    </span>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'center',
  tone = 'dark',
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: 'center' | 'left';
  tone?: 'dark' | 'light';
}) {
  const alignCls = align === 'center' ? 'text-center mx-auto' : 'text-left';
  const titleCls = tone === 'light' ? 'text-white' : 'text-navy-900';
  const descCls = tone === 'light' ? 'text-navy-200' : 'text-navy-500';
  return (
    <div className={`max-w-2xl ${alignCls}`}>
      {eyebrow && (
        <span className="inline-flex items-center gap-2 rounded-full bg-wa-500/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-wa-700">
          <span className="h-1.5 w-1.5 rounded-full bg-wa-500" />
          {eyebrow}
        </span>
      )}
      <h2 className={`mt-4 text-3xl font-bold leading-tight sm:text-4xl ${titleCls}`}>{title}</h2>
      {description && <p className={`mt-4 text-lg leading-relaxed ${descCls}`}>{description}</p>}
    </div>
  );
}

export function Badge({
  children,
  tone = 'wa',
}: {
  children: ReactNode;
  tone?: 'wa' | 'navy' | 'white';
}) {
  const tones = {
    wa: 'bg-wa-500/10 text-wa-700 ring-wa-500/20',
    navy: 'bg-navy-900/5 text-navy-700 ring-navy-900/10',
    white: 'bg-white/10 text-white ring-white/20',
  };
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ring-1 ${tones[tone]}`}>
      {children}
    </span>
  );
}
