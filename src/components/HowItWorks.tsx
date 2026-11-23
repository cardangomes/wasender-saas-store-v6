import { MessageSquareText, UserPlus, Rocket, Headset } from 'lucide-react';
import { SectionHeader } from '@/components/ui';
import { useReveal } from '@/hooks/useReveal';

const steps = [
  { icon: MessageSquareText, title: 'Fale com a gente', desc: 'Clique em qualquer botão e abra a conversa no WhatsApp com nossa equipe.' },
  { icon: UserPlus, title: 'Escolha o produto e a licença', desc: 'Informe qual sistema WaSender deseja e a licença de 30 ou 365 dias. Sem pagamento para o teste.' },
  { icon: Rocket, title: 'Receba seu teste de 2 dias', desc: 'Liberamos 2 dias grátis da licença escolhida para você testar sem compromisso.' },
  { icon: Headset, title: 'Suporte e ativação', desc: 'Tire dúvidas com nosso suporte e ative sua licença somente se gostar.' },
];

export function HowItWorks() {
  const { ref, visible } = useReveal();
  return (
    <section id="como-funciona" className="bg-navy-50/50 py-20 lg:py-28">
      <div className="container-x">
        <SectionHeader
          eyebrow="Como funciona"
          title="Comece em 4 passos simples"
          description="Do primeiro contato ao teste grátis — tudo pelo WhatsApp, sem burocracia."
        />

        <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''} mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8`}>
          {steps.map((s, i) => (
            <div key={s.title} className="relative">
              <div className="rounded-2xl bg-white p-6 shadow-soft ring-1 ring-navy-900/5">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-wa-500 text-white shadow-glow">
                  <s.icon className="h-6 w-6" />
                </div>
                <div className="mt-4 text-xs font-bold uppercase tracking-wider text-wa-600">
                  Passo {i + 1}
                </div>
                <h3 className="mt-1 text-base font-bold text-navy-900">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-600">{s.desc}</p>
              </div>
              {i < steps.length - 1 && (
                <div className="absolute -right-4 top-1/2 hidden h-px w-8 bg-navy-200 lg:block" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
