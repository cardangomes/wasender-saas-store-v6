import { useEffect, useState } from 'react';
import { X, MessageCircle } from 'lucide-react';
import { waLink } from '@/lib/utils';
import { BUSINESS } from '@/data/site';

export function FloatingWhatsApp() {
  const [show, setShow] = useState(false);
  const [bubble, setBubble] = useState(true);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!show) return null;

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-3 sm:bottom-5 sm:right-5">
      {bubble && (
        <div className="relative max-w-[15rem] rounded-2xl rounded-br-md bg-white p-3.5 shadow-card ring-1 ring-navy-900/10">
          <button
            onClick={() => setBubble(false)}
            className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-navy-900 text-white"
            aria-label="Fechar"
          >
            <X className="h-3 w-3" />
          </button>
          <p className="text-xs font-semibold text-navy-900">Fale com a gente</p>
          <p className="mt-0.5 text-xs text-navy-500">Tire dúvidas e peça seu teste grátis.</p>
        </div>
      )}

      <a
        href={waLink(`Olá ${BUSINESS.name}! Quero falar com a equipe.`)}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex h-12 w-12 items-center justify-center rounded-full bg-wa-500 text-white shadow-glow transition-transform hover:scale-105 sm:h-14 sm:w-14"
        aria-label="Falar no WhatsApp"
      >
        <span className="absolute inset-0 rounded-full bg-wa-500 animate-pulse-ring" />
        <MessageCircle className="relative h-6 w-6 sm:h-7 sm:w-7" strokeWidth={2.2} />
      </a>
    </div>
  );
}
