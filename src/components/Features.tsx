import { ShieldCheck, Bot, Megaphone, KanbanSquare, CalendarClock, Users, Zap, BarChart3, Lock } from 'lucide-react';
import { SectionHeader } from '@/components/ui';
import { useReveal } from '@/hooks/useReveal';

const features = [
  { icon: Megaphone, title: 'Disparos em massa', desc: 'Envie texto, imagens, vídeos, áudio e documentos para milhares de contatos com poucos cliques.' },
  { icon: Bot, title: 'Chatbot inteligente', desc: 'Crie fluxos de conversa e respostas automáticas por palavra-chave para atender 24/7.' },
  { icon: KanbanSquare, title: 'Kanban de atendimento', desc: 'Organize leads e clientes em colunas visuais e acompanhe cada etapa do negócio.' },
  { icon: CalendarClock, title: 'Campanhas agendadas', desc: 'Programe envios para a data e hora ideais. O WaSender dispara automaticamente.' },
  { icon: Users, title: 'Múltiplas conexões', desc: 'Conecte vários números de WhatsApp no mesmo painel e gerencie tudo de um lugar.' },
  { icon: BarChart3, title: 'Gestão de contatos', desc: 'Listas, etiquetas e segmentação para campanhas mais precisas e relevantes.' },
  { icon: Zap, title: 'Automação 24/7', desc: 'Respostas e fluxos que trabalham enquanto você foca em fechar negócios.' },
  { icon: Lock, title: 'Teste sem compromisso', desc: '2 dias grátis, sem cartão de crédito e sem pagamento Pix antecipado.' },
  { icon: ShieldCheck, title: 'Suporte por WhatsApp', desc: 'Atendimento direto com nossa equipe para tirar dúvidas e ativar seu acesso.' },
];

export function Features() {
  const { ref, visible } = useReveal();
  return (
    <section id="recursos" className="bg-navy-50/50 py-20 lg:py-28">
      <div className="container-x">
        <SectionHeader
          eyebrow="Recursos verificados"
          title="Tudo o que seu WhatsApp Business precisa"
          description="Recursos reais disponíveis nos sistemas WaSender — do disparo em massa à automação de atendimento."
        />

        <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''} mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6`}>
          {features.map((f, i) => (
            <div
              key={f.title}
              className="group rounded-2xl bg-white p-6 shadow-soft ring-1 ring-navy-900/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-card"
              style={{ transitionDelay: `${i * 50}ms` }}
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-wa-500/10 text-wa-600 transition-colors group-hover:bg-wa-500 group-hover:text-white">
                <f.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-base font-bold text-navy-900">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-navy-600">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
