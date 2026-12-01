import { Sparkles, ShieldCheck, Zap, Clock } from 'lucide-react';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { HeroConversation } from '@/components/HeroConversation';
import { BUSINESS } from '@/data/site';

const stats = [
  { icon: Zap, label: 'Automação', value: '24/7' },
  { icon: ShieldCheck, label: 'Teste grátis', value: '2 dias' },
  { icon: Clock, label: 'Sem cartão', value: 'ou Pix' },
];

export function Hero() {
  return (
    <section id="topo" className="relative overflow-hidden bg-navy-950">
      {/* Background visuals */}
      <div className="absolute inset-0">
        <div className="bg-grid absolute inset-0 opacity-30" />
        <div className="absolute -left-40 -top-40 h-[28rem] w-[28rem] rounded-full bg-wa-500/20 blur-[120px]" />
        <div className="absolute -bottom-40 right-0 h-[32rem] w-[32rem] rounded-full bg-wa-600/10 blur-[140px]" />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950/40 via-navy-950/70 to-navy-950" />
      </div>

      <div className="container-x relative pb-20 pt-32 sm:pt-40 lg:pb-28 lg:pt-48">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
          {/* Copy */}
          <div className="text-center lg:text-left">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-wa-200 ring-1 ring-white/15 backdrop-blur animate-fade-up">
              <Sparkles className="h-3.5 w-3.5" />
              Automação profissional para WhatsApp Business
            </span>

            <h1
              className="mt-6 text-balance text-4xl font-extrabold leading-[1.1] text-white sm:text-5xl lg:text-6xl animate-fade-up"
              style={{ animationDelay: '0.08s' }}
            >
              Transforme seu WhatsApp em uma <span className="text-wa-400">máquina de vendas.</span>
            </h1>

            <p
              className="mt-4 text-balance text-xl font-semibold text-white sm:text-2xl animate-fade-up"
              style={{ animationDelay: '0.12s' }}
            >
              Mais clientes. Mais vendas. Mais resultados.
            </p>

            <p
              className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-navy-200 lg:mx-0 animate-fade-up"
              style={{ animationDelay: '0.16s' }}
            >
              Automatize conversas, organize clientes e transforme seu WhatsApp em uma ferramenta
              profissional de atendimento e vendas.
            </p>

            <div
              className="mt-8 flex flex-col items-center gap-3 sm:flex-row lg:justify-start animate-fade-up"
              style={{ animationDelay: '0.24s' }}
            >
              <WhatsAppButton
                size="lg"
                message={`Olá ${BUSINESS.name}! Quero começar o teste grátis de 2 dias do WaSender 6.0 agora.`}
              >
                Testar agora — grátis por 2 dias
              </WhatsAppButton>
              <a
                href="#produtos"
                className="inline-flex items-center gap-2 rounded-full px-6 py-4 text-base font-semibold text-white ring-1 ring-white/20 transition hover:bg-white/10"
              >
                Ver produtos e planos
              </a>
            </div>

            <p className="mt-4 text-sm text-navy-300 animate-fade-up" style={{ animationDelay: '0.3s' }}>
              Sem cartão de crédito. Sem Pix. Sem compromisso.
            </p>

            {/* Stats */}
            <div
              className="mt-10 grid grid-cols-3 gap-4 border-t border-white/10 pt-6 animate-fade-up"
              style={{ animationDelay: '0.36s' }}
            >
              {stats.map((s) => (
                <div key={s.label} className="text-center lg:text-left">
                  <s.icon className="mx-auto h-5 w-5 text-wa-400 lg:mx-0" />
                  <div className="mt-1.5 text-lg font-bold text-white sm:text-xl">{s.value}</div>
                  <div className="text-xs text-navy-300">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Conversation demo (replaces empty video player) */}
          <div className="relative">
            <HeroConversation />

            {/* Floating badge — hidden on mobile to avoid overflow */}
            <div className="absolute -left-4 top-8 hidden rounded-2xl bg-white p-3 shadow-card xl:block animate-float">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-wa-500/15 text-wa-600">
                  <Zap className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-navy-900">+1.000 contatos</div>
                  <div className="text-[10px] text-navy-500">por campanha</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="relative">
        <svg viewBox="0 0 1440 80" className="block w-full" preserveAspectRatio="none" aria-hidden="true">
          <path fill="#ffffff" d="M0,32 C240,80 480,0 720,24 C960,48 1200,80 1440,40 L1440,80 L0,80 Z" />
        </svg>
      </div>
    </section>
  );
}
