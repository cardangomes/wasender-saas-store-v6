import { useEffect, useState } from 'react';
import { Menu, X, ChevronDown, MessageCircle, Mail } from 'lucide-react';
import { WaLogo } from '@/components/ui';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { waLink } from '@/lib/utils';
import { BUSINESS, WHATSAPP_NUMBER, WHATSAPP_DISPLAY } from '@/data/site';

const links = [
  { href: '#produtos', label: 'Produtos' },
  { href: '#comparativo', label: 'Comparativo' },
  { href: '#app-mobile', label: 'App Mobile' },
  { href: '#como-funciona', label: 'Como funciona' },
  { href: '#transparencia', label: 'Transparência' },
  { href: '#faq', label: 'FAQ' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/90 shadow-soft backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      {/* Contact bar */}
      <div className="bg-navy-950 text-white">
        <div className="container-x flex h-9 items-center justify-center gap-4 text-xs sm:justify-end sm:gap-6">
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-medium text-wa-300 transition-colors hover:text-wa-200"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            {WHATSAPP_DISPLAY}
          </a>
          <span className="hidden h-3 w-px bg-white/20 sm:block" />
          <a
            href={`mailto:${BUSINESS.email}`}
            className="hidden items-center gap-1.5 font-medium text-navy-100 transition-colors hover:text-white sm:inline-flex"
          >
            <Mail className="h-3.5 w-3.5" />
            {BUSINESS.email}
          </a>
        </div>
      </div>

      <nav className="container-x flex h-16 items-center justify-between sm:h-20">
        <a href="#topo" className="flex items-center gap-2.5">
          <WaLogo className="h-9 w-9 sm:h-10 sm:w-10" />
          <span className="flex flex-col leading-none">
            <span className={`text-base font-extrabold tracking-tight sm:text-lg ${scrolled ? 'text-navy-900' : 'text-white'}`}>
              WaSender
            </span>
            <span className={`text-[10px] font-semibold uppercase tracking-widest ${scrolled ? 'text-wa-600' : 'text-wa-300'}`}>
              Brasil
            </span>
          </span>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                scrolled ? 'text-navy-600 hover:bg-navy-50 hover:text-navy-900' : 'text-navy-100 hover:bg-white/10 hover:text-white'
              }`}
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <WhatsAppButton
            size="sm"
            variant={scrolled ? 'primary' : 'light'}
            message={`Olá! Quero falar com a equipe ${BUSINESS.name}.`}
          >
            Falar no WhatsApp
          </WhatsAppButton>
        </div>

        <button
          onClick={() => setOpen((o) => !o)}
          className={`inline-flex h-10 w-10 items-center justify-center rounded-xl lg:hidden ${
            scrolled ? 'text-navy-900 hover:bg-navy-50' : 'text-white hover:bg-white/10'
          }`}
          aria-label="Abrir menu"
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`overflow-hidden bg-white shadow-card transition-[max-height] duration-300 lg:hidden ${
          open ? 'max-h-[520px]' : 'max-h-0'
        }`}
      >
        <div className="container-x space-y-1 py-4">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium text-navy-700 hover:bg-navy-50"
            >
              {l.label}
              <ChevronDown className="h-4 w-4 -rotate-90 text-navy-300" />
            </a>
          ))}
          <div className="pt-2">
            <WhatsAppButton
              className="w-full"
              message={`Olá! Quero falar com a equipe ${BUSINESS.name}.`}
            >
              Falar no WhatsApp
            </WhatsAppButton>
          </div>
        </div>
      </div>
    </header>
  );
}
