import { MessageSquareText, UserPlus, Rocket, Headset, MonitorSmartphone, KeyRound } from 'lucide-react';
import { SectionHeader } from '@/components/ui';
import { useReveal } from '@/hooks/useReveal';

const steps = [
  { icon: MessageSquareText, title: 'Fale com a gente', desc: 'Clique em qualquer botão e abra a conversa no WhatsApp com nossa equipe. Informamos valores e condições.' },
  { icon: UserPlus, title: 'Escolha o produto e o plano', desc: 'Informe qual sistema WaSender deseja (6.0 ou WaSenderBrasil) e o plano de 30 ou 365 dias. Sem pagamento para o teste.' },
  { icon: Rocket, title: 'Receba seu teste de 2 dias', desc: 'Liberamos 2 dias grátis da licença escolhida para você testar sem compromisso. Sem cartão e sem Pix.' },
  { icon: KeyRound, title: 'Ativação e instalação', desc: 'Após a contratação, enviamos o sistema e as instruções de instalação pelo WhatsApp. Processo simples, com suporte.' },
  { icon: Headset, title: 'Suporte contínuo', desc: 'Tire dúvidas com nosso suporte diretamente pelo WhatsApp durante todo o período da licença.' },
  { icon: MonitorSmartphone, title: 'Compatibilidade', desc: 'Os sistemas WaSender 6.0 e WaSenderBrasil funcionam em computadores com Windows. Não há versão para Mac, Linux ou iPhone.' },
];

export function HowItWorks() {
  const { ref, visible } = useReveal();
  return (
    <section id="como-funciona" className="bg-navy-50/50 py-20 lg:py-28">
      <div className="container-x">
        <SectionHeader
          eyebrow="Como funciona"
          title="Da contratação à ativação"
          description="Todo o processo é feito pelo WhatsApp, sem burocracia. Veja como funciona do primeiro contato ao suporte contínuo."
        />

        <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''} mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6`}>
          {steps.map((s, i) => (
            <div
              key={s.title}
              className="rounded-2xl bg-white p-6 shadow-soft ring-1 ring-navy-900/5"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-2xl bg-wa-500 text-white shadow-glow">
                  <s.icon className="h-5 w-5" />
                </div>
                <div className="text-xs font-bold uppercase tracking-wider text-wa-600">
                  Passo {i + 1}
                </div>
              </div>
              <h3 className="mt-4 text-base font-bold text-navy-900">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-navy-600">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
