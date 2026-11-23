import { MessageCircle, Clock, ShieldCheck, Headset } from 'lucide-react';
import { SectionHeader } from '@/components/ui';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { useReveal } from '@/hooks/useReveal';
import { BUSINESS } from '@/data/site';

export function Support() {
  const { ref, visible } = useReveal();
  return (
    <section id="suporte" className="relative overflow-hidden bg-navy-950 py-20 text-white lg:py-28">
      <div className="absolute inset-0">
        <div className="bg-grid absolute inset-0 opacity-20" />
        <div className="absolute -left-32 bottom-0 h-96 w-96 rounded-full bg-wa-500/15 blur-[120px]" />
      </div>
      <div className="container-x relative">
        <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''} grid items-center gap-12 lg:grid-cols-2`}>
          <div>
            <SectionHeader
              tone="light"
              align="left"
              eyebrow="Suporte WhatsApp"
              title="Fale com a gente agora mesmo"
              description="Atendimento, compras, teste grátis e suporte — tudo direto no WhatsApp. Nossa equipe está pronta para te ajudar."
            />
            <div className="mt-8 space-y-4">
              <SupportRow icon={MessageCircle} label="WhatsApp" value={BUSINESS.whatsappDisplay} />
              <SupportRow icon={Clock} label="Teste grátis" value="2 dias, sem cartão e sem Pix" />
              <SupportRow icon={ShieldCheck} label="Licença" value="30 ou 365 dias, sem renovação automática" />
              <SupportRow icon={Headset} label="Suporte" value="Direto pelo WhatsApp" />
            </div>
            <div className="mt-8">
              <WhatsAppButton size="lg" message={`Olá ${BUSINESS.name}! Preciso de suporte pelo WhatsApp.`}>
                {BUSINESS.whatsappDisplay}
              </WhatsAppButton>
            </div>
          </div>

          {/* Chat bubble illustration */}
          <div className="relative">
            <div className="rounded-3xl bg-white/5 p-6 ring-1 ring-white/10 backdrop-blur">
              <div className="space-y-3">
                <div className="flex justify-end">
                  <div className="max-w-[80%] rounded-2xl rounded-br-md bg-wa-500 px-4 py-2.5 text-sm text-white shadow-glow">
                    Olá! Quero o teste grátis da licença de 365 dias.
                  </div>
                </div>
                <div className="flex justify-start">
                  <div className="max-w-[80%] rounded-2xl rounded-bl-md bg-white px-4 py-2.5 text-sm text-navy-800 shadow-soft">
                    Olá! Claro. Vou liberar 2 dias grátis agora — sem cartão nem Pix. Qual produto WaSender você quer testar?
                  </div>
                </div>
                <div className="flex justify-end">
                  <div className="max-w-[80%] rounded-2xl rounded-br-md bg-wa-500 px-4 py-2.5 text-sm text-white shadow-glow">
                    WaSender Windows, por favor.
                  </div>
                </div>
                <div className="flex justify-start">
                  <div className="max-w-[80%] rounded-2xl rounded-bl-md bg-white px-4 py-2.5 text-sm text-navy-800 shadow-soft">
                    Perfeito! Acesso liberado por 2 dias. Bom teste!
                  </div>
                </div>
              </div>
              <p className="mt-4 text-center text-xs text-navy-300">Conversa ilustrativa de atendimento</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SupportRow({ icon: Icon, label, value }: { icon: typeof MessageCircle; label: string; value: string }) {
  return (
    <div className="flex items-center gap-4 rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
      <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-wa-500/15 text-wa-300">
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <div className="text-xs font-semibold uppercase tracking-wider text-navy-400">{label}</div>
        <div className="text-sm font-bold text-white">{value}</div>
      </div>
    </div>
  );
}
