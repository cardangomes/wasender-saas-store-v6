import { MessageCircle } from 'lucide-react';
import { waLink } from '@/lib/utils';

export function WhatsAppButton({
  message,
  children,
  variant = 'primary',
  size = 'md',
  className = '',
}: {
  message: string;
  children: React.ReactNode;
  variant?: 'primary' | 'ghost' | 'light';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}) {
  const sizes = {
    sm: 'px-4 py-2 text-sm gap-2',
    md: 'px-5 py-3 text-sm gap-2',
    lg: 'px-7 py-4 text-base gap-2.5',
  };
  const variants = {
    primary:
      'bg-wa-500 text-white shadow-glow hover:bg-wa-600 hover:shadow-[0_0_50px_-8px_rgba(37,211,102,0.55)]',
    ghost: 'bg-white text-navy-900 ring-1 ring-navy-900/10 hover:ring-navy-900/20 hover:bg-navy-50',
    light: 'bg-white/10 text-white ring-1 ring-white/25 backdrop-blur hover:bg-white/20',
  };
  return (
    <a
      href={waLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex items-center justify-center rounded-full font-semibold transition-all duration-300 active:scale-[0.98] ${sizes[size]} ${variants[variant]} ${className}`}
    >
      <MessageCircle className="h-4 w-4 transition-transform group-hover:scale-110" strokeWidth={2.2} />
      {children}
    </a>
  );
}
