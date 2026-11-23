import { useEffect, useState } from 'react';
import {
  Search,
  Send,
  Bot,
  Users,
  Megaphone,
  Settings,
  Inbox,
  Paperclip,
  Mic,
  Check,
  CheckCheck,
  Image as ImageIcon,
  Video,
  FileText,
  Calendar,
  Plus,
  Filter,
  KanbanSquare,
  Smartphone,
  Monitor,
  ChevronRight,
} from 'lucide-react';

/* ----------------------------------------------------------------- */
/* Shared atoms                                                       */
/* ----------------------------------------------------------------- */

function WaBubble({ children, side }: { children: React.ReactNode; side: 'in' | 'out' }) {
  return (
    <div className={`flex ${side === 'out' ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`max-w-[78%] rounded-2xl px-3 py-2 text-[11px] leading-snug shadow-sm ${
          side === 'out' ? 'bg-wa-500/90 text-white rounded-br-md' : 'bg-white text-navy-800 rounded-bl-md ring-1 ring-navy-900/5'
        }`}
      >
        {children}
      </div>
    </div>
  );
}

function PhoneFrame({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <div className="relative mx-auto w-full max-w-[260px]">
      <div className="rounded-[2.2rem] border-[6px] border-navy-900 bg-navy-900 p-1 shadow-card">
        <div className={`relative overflow-hidden rounded-[1.7rem] ${dark ? 'bg-navy-950' : 'bg-wa-50'}`}>
          <div className="absolute left-1/2 top-0 z-10 h-5 w-20 max-w-[60%] -translate-x-1/2 rounded-b-2xl bg-navy-900" />
          {children}
        </div>
      </div>
    </div>
  );
}

function IllustrativeTag({ platform }: { platform: 'Windows' | 'Android' }) {
  return (
    <span className="absolute -top-3 left-1/2 z-20 -translate-x-1/2 rounded-full bg-navy-900 px-2.5 py-1 text-center text-[9px] font-semibold uppercase tracking-wider text-white shadow-soft sm:px-3 sm:text-[10px]">
      Demonstração · {platform}
    </span>
  );
}

/* ----------------------------------------------------------------- */
/* 1. WaSender Windows — WhatsApp Web-style inbox                     */
/* ----------------------------------------------------------------- */

export function MockupWindowsModern() {
  const chats = [
    { name: 'Loja Bella Boutique', last: 'Perfeito, vou confirmar o pedido', time: '09:41', unread: 2, active: true },
    { name: 'Carlos Mendes', last: 'Qual o valor do frete?', time: '09:35', unread: 0 },
    { name: 'Ana Paula Cosméticos', last: 'Obrigada pelo atendimento!', time: '09:20', unread: 0 },
    { name: 'Studio Fit', last: 'Horário marcado para amanhã', time: '08:52', unread: 1 },
  ];

  return (
    <div className="relative rounded-2xl bg-white p-3 shadow-card ring-1 ring-navy-900/5 sm:p-4">
      <IllustrativeTag platform="Windows" />
      <div className="grid min-w-0 grid-cols-[1fr_1.4fr] overflow-hidden rounded-xl border border-navy-900/10 bg-white">
        {/* Sidebar */}
        <div className="min-w-0 border-r border-navy-900/10 bg-navy-50/60">
          <div className="flex items-center gap-2 border-b border-navy-900/10 px-3 py-2.5">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-wa-500 text-white">
              <Inbox className="h-4 w-4" />
            </div>
            <span className="text-xs font-bold text-navy-900">Conversas</span>
            <span className="ml-auto rounded-full bg-wa-500/15 px-2 py-0.5 text-[10px] font-semibold text-wa-700">128</span>
          </div>
          <div className="flex gap-1 px-3 py-2">
            {['Todas', 'Não lidas', 'Grupos'].map((t, i) => (
              <span
                key={t}
                className={`rounded-full px-2 py-0.5 text-[9px] font-medium ${
                  i === 0 ? 'bg-wa-500/15 text-wa-700' : 'text-navy-400'
                }`}
              >
                {t}
              </span>
            ))}
          </div>
          {chats.map((c) => (
            <div
              key={c.name}
              className={`flex items-center gap-2 border-b border-navy-900/5 px-3 py-2 ${
                c.active ? 'bg-wa-500/10' : 'hover:bg-white'
              }`}
            >
              <div className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-navy-200 text-[10px] font-bold text-navy-700">
                {c.name.slice(0, 2).toUpperCase()}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between">
                  <span className="truncate text-[11px] font-semibold text-navy-900">{c.name}</span>
                  <span className="text-[8px] text-navy-400">{c.time}</span>
                </div>
                <span className="block truncate text-[9px] text-navy-500">{c.last}</span>
              </div>
              {c.unread > 0 && (
                <span className="flex h-4 w-4 items-center justify-center rounded-full bg-wa-500 text-[8px] font-bold text-white">
                  {c.unread}
                </span>
              )}
            </div>
          ))}
        </div>

        {/* Chat */}
        <div className="flex flex-col bg-wa-50/40">
          <div className="flex items-center gap-2 border-b border-navy-900/10 bg-white px-3 py-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-navy-200 text-[10px] font-bold text-navy-700">
              LB
            </div>
            <div className="flex-1">
              <div className="text-[11px] font-semibold text-navy-900">Loja Bella Boutique</div>
              <div className="flex items-center gap-1 text-[8px] text-wa-600">
                <span className="h-1.5 w-1.5 rounded-full bg-wa-500" /> online
              </div>
            </div>
            <Search className="h-3.5 w-3.5 text-navy-400" />
          </div>
          <div className="flex flex-1 flex-col gap-1.5 px-3 py-3">
            <WaBubble side="in">Oi! Ainda tem o vestido azul em estoque? 👗</WaBubble>
            <WaBubble side="out">
              Tem sim! Tamanhos P, M e G. Quer que eu reserve? <CheckCheck className="ml-1 inline h-3 w-3 text-wa-100" />
            </WaBubble>
            <WaBubble side="in">Perfeito, vou confirmar o pedido</WaBubble>
            <div className="mt-auto flex items-center gap-2 rounded-full bg-white px-3 py-1.5 ring-1 ring-navy-900/10">
              <Paperclip className="h-3.5 w-3.5 text-navy-400" />
              <span className="text-[10px] text-navy-400">Mensagem…</span>
              <Send className="ml-auto h-3.5 w-3.5 text-wa-500" />
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-3 flex flex-wrap items-center gap-1.5">
        {[
          { i: Inbox, l: 'Conversas', on: true },
          { i: Megaphone, l: 'Campanhas' },
          { i: Bot, l: 'Chatbot' },
          { i: Settings, l: 'Ferramentas' },
        ].map(({ i: Icon, l, on }) => (
          <span
            key={l}
            className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[10px] font-semibold ${
              on ? 'bg-wa-500 text-white' : 'bg-navy-100 text-navy-600'
            }`}
          >
            <Icon className="h-3.5 w-3.5 flex-shrink-0" />
            {l}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ----------------------------------------------------------------- */
/* 2. WaSenderBrasil Windows — classic cards interface                */
/* ----------------------------------------------------------------- */

export function MockupWindowsClassic() {
  const cards = [
    { i: Megaphone, l: 'Disparo em Massa', d: 'Campanhas', tone: 'wa' },
    { i: Users, l: 'Contatos', d: '2.840 contatos', tone: 'navy' },
    { i: KanbanSquare, l: 'Kanban', d: 'Negócios', tone: 'wa' },
    { i: Bot, l: 'Chatbot', d: 'Fluxos', tone: 'navy' },
    { i: Calendar, l: 'Agendar', d: '12 agendados', tone: 'wa' },
    { i: Filter, l: 'Filtros', d: 'Segmentar', tone: 'navy' },
  ] as const;

  return (
    <div className="relative rounded-2xl bg-white p-3 shadow-card ring-1 ring-navy-900/5 sm:p-4">
      <IllustrativeTag platform="Windows" />
      <div className="flex items-center justify-between border-b border-navy-900/10 pb-2.5">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-wa-500 text-white">
            <Monitor className="h-4 w-4" />
          </div>
          <span className="text-xs font-bold text-navy-900">WaSenderBrasil</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="flex items-center gap-1 rounded-full bg-wa-500/10 px-2 py-0.5 text-[9px] font-semibold text-wa-700">
            <span className="h-1.5 w-1.5 rounded-full bg-wa-500" /> 3 conexões
          </span>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2">
        {cards.map(({ i: Icon, l, d, tone }) => (
          <div
            key={l}
            className="rounded-xl border border-navy-900/10 bg-gradient-to-br from-white to-navy-50/60 p-2.5 transition hover:shadow-soft"
          >
            <div
              className={`flex h-7 w-7 items-center justify-center rounded-lg ${
                tone === 'wa' ? 'bg-wa-500/15 text-wa-600' : 'bg-navy-900/10 text-navy-700'
              }`}
            >
              <Icon className="h-4 w-4" />
            </div>
            <div className="mt-1.5 text-[10px] font-bold text-navy-900">{l}</div>
            <div className="text-[8px] text-navy-400">{d}</div>
          </div>
        ))}
      </div>

      {/* Kanban strip */}
      <div className="mt-3 rounded-xl border border-navy-900/10 bg-navy-50/40 p-2">
        <div className="mb-1.5 flex items-center gap-1.5 text-[10px] font-bold text-navy-700">
          <KanbanSquare className="h-3.5 w-3.5 text-wa-600" /> Kanban de Atendimento
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          {[
            { t: 'Novos', n: 24, c: 'bg-wa-500/15 text-wa-700' },
            { t: 'Em atendimento', n: 11, c: 'bg-amber-500/15 text-amber-700' },
            { t: 'Fechados', n: 47, c: 'bg-navy-900/10 text-navy-700' },
          ].map((col) => (
            <div key={col.t} className="rounded-lg bg-white p-1.5 ring-1 ring-navy-900/5">
              <div className={`mb-1 inline-block rounded px-1.5 py-0.5 text-[8px] font-bold ${col.c}`}>{col.t}</div>
              {[1, 2].map((k) => (
                <div key={k} className="mb-1 rounded-md bg-navy-50 px-1.5 py-1 text-[8px] text-navy-600">
                  Lead #{col.n + k}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ----------------------------------------------------------------- */
/* 3. WaSender Responder Android — auto replies                       */
/* ----------------------------------------------------------------- */

export function MockupResponderAndroid() {
  return (
    <PhoneFrame>
      <div className="relative pt-6">
        <IllustrativeTag platform="Android" />
        <div className="flex items-center gap-2 bg-wa-600 px-3 py-2 text-white">
          <div className="flex h-6 w-6 items-center justify-center rounded-full bg-white/20 text-[10px] font-bold">MJ</div>
          <div className="flex-1">
            <div className="text-[11px] font-bold">Maria Joana</div>
            <div className="text-[8px] text-wa-100">Resposta automática ativa</div>
          </div>
          <Bot className="h-4 w-4 text-wa-100" />
        </div>
        <div className="flex flex-col gap-1.5 px-3 py-3" style={{ minHeight: '300px' }}>
          <WaBubble side="in">Qual o horário de funcionamento?</WaBubble>
          <WaBubble side="out">
            Olá! Atendemos de seg. a sáb., 8h às 18h. Posso te ajudar? <CheckCheck className="ml-1 inline h-3 w-3 text-wa-100" />
          </WaBubble>
          <WaBubble side="in">Vocês fazem entrega?</WaBubble>
          <WaBubble side="out">
            Sim! Entrega grátis na cidade. Qual seu CEP? <CheckCheck className="ml-1 inline h-3 w-3 text-wa-100" />
          </WaBubble>

          {/* Keyword rule chip */}
          <div className="mt-1 rounded-xl bg-navy-900 p-2 text-white">
            <div className="flex items-center gap-1.5 text-[9px] font-semibold text-wa-300">
              <Bot className="h-3 w-3" /> Regra: palavra-chave
            </div>
            <div className="mt-1 flex flex-wrap gap-1">
              {['horário', 'entrega', 'preço'].map((k) => (
                <span key={k} className="rounded-full bg-white/10 px-2 py-0.5 text-[8px]">#{k}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </PhoneFrame>
  );
}

/* ----------------------------------------------------------------- */
/* 4. WaSender em Massa Android — mobile campaigns                    */
/* ----------------------------------------------------------------- */

export function MockupMassaAndroid() {
  return (
    <PhoneFrame>
      <div className="relative pt-6">
        <IllustrativeTag platform="Android" />
        <div className="flex items-center gap-2 bg-wa-600 px-3 py-2 text-white">
          <Megaphone className="h-4 w-4" />
          <span className="flex-1 text-[11px] font-bold">Nova Campanha</span>
          <Plus className="h-4 w-4 text-wa-100" />
        </div>
        <div className="space-y-2 p-3" style={{ minHeight: '300px' }}>
          <div className="rounded-xl bg-white p-2.5 ring-1 ring-navy-900/5">
            <div className="text-[9px] font-semibold text-navy-400">Mensagem</div>
            <div className="mt-1 text-[10px] text-navy-800">
              Promoção relâmpago! 20% OFF hoje. Responda SIM para reservar.
            </div>
          </div>

          <div className="grid grid-cols-4 gap-1.5">
            {[
              { i: ImageIcon, l: 'Imagem' },
              { i: Video, l: 'Vídeo' },
              { i: Mic, l: 'Áudio' },
              { i: FileText, l: 'Doc' },
            ].map(({ i: Icon, l }) => (
              <div
                key={l}
                className="flex flex-col items-center gap-1 rounded-lg bg-white py-2 ring-1 ring-navy-900/5"
              >
                <Icon className="h-4 w-4 text-wa-600" />
                <span className="text-[8px] font-medium text-navy-500">{l}</span>
              </div>
            ))}
          </div>

          <div className="rounded-xl bg-white p-2.5 ring-1 ring-navy-900/5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-[9px] font-semibold text-navy-400">
                <Calendar className="h-3 w-3" /> Agendar
              </div>
              <span className="text-[9px] font-bold text-wa-600">Hoje, 18:00</span>
            </div>
          </div>

          <div className="rounded-xl bg-wa-500/10 p-2.5">
            <div className="flex items-center justify-between text-[9px]">
              <span className="font-semibold text-navy-700">Lista: Clientes VIP</span>
              <span className="font-bold text-wa-700">1.240 contatos</span>
            </div>
          </div>

          <div className="flex items-center justify-center gap-2 rounded-full bg-wa-500 py-2 text-[10px] font-bold text-white shadow-glow">
            <Send className="h-3.5 w-3.5" /> Disparar campanha
          </div>
        </div>
      </div>
    </PhoneFrame>
  );
}

/* ----------------------------------------------------------------- */
/* Chatbot demo (clearly labeled illustrative flow)                   */
/* ----------------------------------------------------------------- */

export function ChatbotDemo() {
  const steps = [
    { side: 'in', text: 'Oi, quero saber sobre as licenças' },
    { side: 'out', text: 'Olá! Temos a licença de 30 dias (R$ 77) e a de 365 dias (R$ 297 = R$ 24,75/mês). Quer testar 2 dias grátis?' },
    { side: 'in', text: 'Sim, quero o teste grátis!' },
    { side: 'out', text: 'Perfeito! Sem cartão e sem Pix. Vou liberar seu acesso agora mesmo.' },
  ];
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (shown >= steps.length) return;
    const t = setTimeout(() => setShown((s) => s + 1), shown === 0 ? 600 : 1400);
    return () => clearTimeout(t);
  }, [shown, steps.length]);

  return (
    <div className="relative overflow-hidden rounded-2xl bg-navy-900 p-5 shadow-card sm:p-6">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-40" />
      <div className="relative">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-wa-500 text-white">
              <Bot className="h-5 w-5" />
              <span className="absolute inset-0 rounded-full bg-wa-500 animate-pulse-ring" />
            </div>
            <div>
              <div className="text-sm font-bold text-white">Chatbot WaSender</div>
              <div className="flex items-center gap-1 text-xs text-wa-300">
                <span className="h-1.5 w-1.5 rounded-full bg-wa-400" /> demonstração ilustrativa
              </div>
            </div>
          </div>
          <span className="rounded-full bg-white/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-wa-200 ring-1 ring-white/15">
            Simulação
          </span>
        </div>

        <div className="space-y-2.5 rounded-xl bg-navy-950/60 p-4 ring-1 ring-white/5" style={{ minHeight: '240px' }}>
          {steps.slice(0, shown).map((s, i) => (
            <div
              key={i}
              className={`flex ${s.side === 'out' ? 'justify-end' : 'justify-start'} animate-fade-up`}
            >
              <div
                className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed shadow-sm ${
                  s.side === 'out'
                    ? 'bg-wa-500 text-white rounded-br-md'
                    : 'bg-white text-navy-800 rounded-bl-md'
                }`}
              >
                {s.text}
                {s.side === 'out' && <Check className="ml-1 inline h-3.5 w-3.5 text-wa-100" />}
              </div>
            </div>
          ))}
          {shown < steps.length && (
            <div className="flex justify-start">
              <div className="flex items-center gap-1 rounded-2xl bg-white px-4 py-3">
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

        <div className="mt-3 flex items-center gap-2 rounded-full bg-white/5 px-4 py-2.5 ring-1 ring-white/10">
          <span className="text-sm text-navy-300">Digite uma mensagem…</span>
          <Send className="ml-auto h-4 w-4 text-wa-400" />
        </div>
        <p className="mt-3 text-center text-xs text-navy-300">
          Fluxo ilustrativo — não é uma integração ao vivo.
        </p>
      </div>
    </div>
  );
}

/* Gallery card with platform icon */
export function GalleryCard({
  platform,
  label,
  children,
}: {
  platform: 'Windows' | 'Android';
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="group relative min-w-0 overflow-hidden rounded-2xl bg-white p-4 shadow-card ring-1 ring-navy-900/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-glow">
      <div className="mb-3 flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy-700">
          {platform === 'Windows' ? <Monitor className="h-4 w-4 flex-shrink-0 text-wa-600" /> : <Smartphone className="h-4 w-4 flex-shrink-0 text-wa-600" />}
          {platform}
        </span>
        <ChevronRight className="h-4 w-4 flex-shrink-0 text-navy-300 transition-transform group-hover:translate-x-1" />
      </div>
      <div className="min-w-0">{children}</div>
      <p className="mt-3 text-center text-xs font-medium text-navy-500">{label}</p>
    </div>
  );
}
