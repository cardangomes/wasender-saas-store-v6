import { useEffect, useRef, useState } from 'react';
import { CheckCheck, Bot } from 'lucide-react';

interface Step {
  side: 'in' | 'out';
  text: string;
  bot?: boolean;
}

const CONVERSATION: Step[] = [
  { side: 'in', text: 'Oi! Vocês fazem automação de WhatsApp?' },
  { side: 'out', text: 'Olá! Sim. O WaSender envia respostas automáticas e organiza suas conversas em um só lugar.' },
  { side: 'in', text: 'E se alguém mandar mensagem fora do horário comercial?' },
  { side: 'out', bot: true, text: 'O bot responde sozinho: "Recebemos sua mensagem! Voltamos no horário comercial das 8h às 18h. Já já falo com você."' },
  { side: 'in', text: 'Legal! E como funcionam as licenças?' },
  { side: 'out', text: 'Temos licença de 30 dias (R$ 77) e de 365 dias (R$ 297 = R$ 24,75/mês). Sem renovação automática.' },
];

export function HeroConversation() {
  const [shown, setShown] = useState(0);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (shown >= CONVERSATION.length) return;
    const t = setTimeout(() => setShown((s) => s + 1), shown === 0 ? 800 : 1700);
    return () => clearTimeout(t);
  }, [shown]);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [shown]);

  return (
    <div className="relative mx-auto w-full max-w-[340px] animate-fade-up" style={{ animationDelay: '0.2s' }}>
      {/* Phone frame */}
      <div className="rounded-[2.4rem] border-[7px] border-navy-900 bg-navy-900 p-1.5 shadow-card">
        <div className="relative overflow-hidden rounded-[1.8rem] bg-wa-50">
          {/* Notch */}
          <div className="absolute left-1/2 top-0 z-10 h-6 w-24 max-w-[65%] -translate-x-1/2 rounded-b-2xl bg-navy-900" />

          {/* Illustrative tag */}
          <span className="absolute -top-2.5 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full bg-navy-900 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white shadow-soft">
            Demonstração ilustrativa
          </span>

          {/* Header */}
          <div className="flex items-center gap-2.5 bg-wa-600 px-4 pb-3 pt-7 text-white">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-xs font-bold">WB</div>
            <div className="flex-1">
              <div className="text-sm font-bold leading-tight">WaSender Brasil</div>
              <div className="flex items-center gap-1 text-[10px] text-wa-100">
                <span className="h-1.5 w-1.5 rounded-full bg-wa-200" /> online
              </div>
            </div>
            <Bot className="h-4 w-4 text-wa-100" />
          </div>

          {/* Chat body */}
          <div
            ref={scrollRef}
            className="scrollbar-hidden space-y-2.5 overflow-y-auto px-3.5 py-4"
            style={{ maxHeight: '54vh', minHeight: '280px' }}
          >
            {CONVERSATION.slice(0, shown).map((s, i) => (
              <div key={i} className={`flex ${s.side === 'out' ? 'justify-end' : 'justify-start'} animate-fade-up`}>
                <div
                  className={`max-w-[82%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed shadow-sm ${
                    s.side === 'out'
                      ? 'bg-wa-500 text-white rounded-br-md'
                      : 'bg-white text-navy-800 rounded-bl-md ring-1 ring-navy-900/5'
                  }`}
                >
                  {s.bot && (
                    <span className="mb-1 flex items-center gap-1 text-[9px] font-semibold uppercase tracking-wider text-wa-100">
                      <Bot className="h-3 w-3" /> Resposta automática
                    </span>
                  )}
                  {s.text}
                  {s.side === 'out' && (
                    <CheckCheck className="ml-1 inline h-3 w-3 text-wa-100" />
                  )}
                </div>
              </div>
            ))}

            {shown < CONVERSATION.length && (
              <div className="flex justify-start animate-fade-in">
                <div className="flex items-center gap-1 rounded-2xl bg-white px-3.5 py-2.5 ring-1 ring-navy-900/5">
                  {[0, 1, 2].map((d) => (
                    <span
                      key={d}
                      className="h-1.5 w-1.5 rounded-full bg-navy-400 animate-typing-dot"
                      style={{ animationDelay: `${d * 0.2}s` }}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Input bar (decorative) */}
          <div className="flex items-center gap-2 border-t border-navy-900/5 bg-white px-3.5 py-2.5">
            <span className="flex-1 text-xs text-navy-400">Mensagem…</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-wa-500 text-white">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor"><path d="M3 20l18-8L3 4v6l13 2-13 2z"/></svg>
            </span>
          </div>
        </div>
      </div>

      {/* Caption */}
      <p className="mt-4 text-center text-xs text-navy-300">
        Conversa ilustrativa — não é uma integração ao vivo.
      </p>
    </div>
  );
}


