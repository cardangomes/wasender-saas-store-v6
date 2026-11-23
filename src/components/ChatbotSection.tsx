import { Bot } from 'lucide-react';
import { SectionHeader } from '@/components/ui';
import { useReveal } from '@/hooks/useReveal';
import { ChatbotDemo } from '@/components/Mockups';

export function ChatbotSection() {
  const { ref, visible } = useReveal();
  return (
    <section id="chatbot" className="bg-white py-20 lg:py-28">
      <div className="container-x">
        <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''} grid items-center gap-12 min-w-0 lg:grid-cols-2 lg:gap-16`}>
          <div className="min-w-0">
            <SectionHeader
              align="left"
              eyebrow="Chatbot WaSender"
              title="Atendimento automatizado que converte"
              description="Veja um fluxo ilustrativo de como o chatbot responde clientes automaticamente, qualifica leads e direciona para o próximo passo."
            />
            <ul className="mt-8 space-y-4">
              {[
                'Respostas automáticas por palavra-chave, 24 horas por dia',
                'Fluxos de conversa personalizáveis para cada cenário',
                'Direcionamento para teste, compra ou suporte humano',
                'Funciona nos sistemas Windows e apps Android',
              ].map((t) => (
                <li key={t} className="flex items-start gap-3 text-sm text-navy-700">
                  <span className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-wa-500/15 text-wa-600">
                    <Bot className="h-3.5 w-3.5" />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <ChatbotDemo />
        </div>
      </div>
    </section>
  );
}
