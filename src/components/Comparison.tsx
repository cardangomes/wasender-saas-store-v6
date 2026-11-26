import { Check, X, Monitor } from 'lucide-react';
import { SectionHeader } from '@/components/ui';
import { useReveal } from '@/hooks/useReveal';
import { MockupWindowsModern, MockupWindowsClassic } from '@/components/Mockups';

const rows = [
  { label: 'Estilo de interface', a: 'WhatsApp Web renovado', b: 'Cards clássicos', aOn: true, bOn: true },
  { label: 'Caixa de entrada em tempo real', a: true, b: false },
  { label: 'Ferramentas em cards', a: false, b: true },
  { label: 'Múltiplas conexões', a: true, b: true },
  { label: 'Campanhas e disparos', a: true, b: true },
  { label: 'Chatbot integrado', a: true, b: true },
  { label: 'Kanban de atendimento', a: false, b: true },
  { label: 'Abas (Conversas, Campanhas, Chatbot)', a: true, b: false },
];

function Cell({ value }: { value: boolean | string }) {
  if (typeof value === 'boolean')
    return value ? (
      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-wa-500/15 text-wa-600">
        <Check className="h-4 w-4" strokeWidth={3} />
      </span>
    ) : (
      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-navy-100 text-navy-400">
        <X className="h-4 w-4" strokeWidth={3} />
      </span>
    );
  return <span className="text-sm font-medium text-navy-700">{value}</span>;
}

export function Comparison() {
  const { ref, visible } = useReveal();
  return (
    <section id="comparativo" className="bg-navy-50/50 py-20 lg:py-28">
      <div className="container-x">
        <SectionHeader
          eyebrow="Comparativo"
          title="WaSender 6.0 ou WaSenderBrasil?"
          description="São dois softwares independentes do mesmo fornecedor, com interfaces e ferramentas próprias. Compare para decidir qual se encaixa no seu fluxo de trabalho."
        />

        <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''} mt-12 grid gap-6 lg:grid-cols-[1fr_1.2fr] lg:gap-10`}>
          {/* Mockups side */}
          <div className="grid gap-6 min-w-0">
            <div className="min-w-0">
              <div className="mb-2 flex items-center gap-2 text-sm font-bold text-navy-900">
                <Monitor className="h-4 w-4 flex-shrink-0 text-wa-600" /> WaSender 6.0
              </div>
              <MockupWindowsModern />
            </div>
            <div className="min-w-0">
              <div className="mb-2 flex items-center gap-2 text-sm font-bold text-navy-900">
                <Monitor className="h-4 w-4 flex-shrink-0 text-navy-700" /> WaSenderBrasil
              </div>
              <MockupWindowsClassic />
            </div>
          </div>

          {/* Table side — scrollable on small screens with scroll hint */}
          <div className="min-w-0">
            <div className="overflow-x-auto rounded-2xl bg-white shadow-soft ring-1 ring-navy-900/10 [-webkit-overflow-scrolling:touch]">
              <div className="w-full min-w-[380px]">
                <div className="grid grid-cols-[1.3fr_1fr_1fr] border-b border-navy-900/10 bg-navy-50/60 text-xs font-bold uppercase tracking-wider text-navy-500">
                  <div className="px-4 py-3">Recurso</div>
                  <div className="px-4 py-3 text-center text-wa-700">WaSender 6.0</div>
                  <div className="px-4 py-3 text-center text-navy-700">WaSenderBrasil</div>
                </div>
                {rows.map((r, i) => (
                  <div
                    key={r.label}
                    className={`grid grid-cols-[1.3fr_1fr_1fr] items-center text-sm ${
                      i % 2 ? 'bg-navy-50/30' : 'bg-white'
                    }`}
                  >
                    <div className="px-4 py-3 font-medium text-navy-700">{r.label}</div>
                    <div className="px-4 py-3 text-center">
                      <Cell value={r.a} />
                    </div>
                    <div className="px-4 py-3 text-center">
                      <Cell value={r.b} />
                    </div>
                  </div>
                ))}
                <div className="border-t border-navy-900/10 bg-navy-50/40 p-4 text-center text-xs text-navy-500">
                  Cada licença é específica do produto escolhido na compra. Os mesmos planos se aplicam a WaSender 6.0 e WaSenderBrasil.
                </div>
              </div>
            </div>
            <p className="mt-2 text-center text-[11px] text-navy-400 lg:hidden">
              Arraste para o lado para ver toda a tabela →
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
