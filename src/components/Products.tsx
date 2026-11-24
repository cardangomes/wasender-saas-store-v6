import { Monitor, Smartphone, Check, CircleDot, MessageCircle } from 'lucide-react';
import { SectionHeader, Badge } from '@/components/ui';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { useReveal } from '@/hooks/useReveal';
import { waLink } from '@/lib/utils';
import { PRODUCTS, BUSINESS, type Product } from '@/data/site';
import { MockupWindowsModern, MockupWindowsClassic, MockupResponderAndroid, MockupMassaAndroid } from '@/components/Mockups';

const PRODUCT_MOCKUPS: Record<string, React.ReactNode> = {
  'wasender-6': <MockupWindowsModern />,
  wasenderbrasil: <MockupWindowsClassic />,
};

export function Products() {
  return (
    <section id="produtos" className="bg-white py-20 lg:py-28">
      <div className="container-x">
        <SectionHeader
          eyebrow="Catálogo de produtos"
          title="Dois sistemas Windows, cada um com sua identidade"
          description="WaSender 6.0 e WaSenderBrasil são softwares independentes do mesmo fornecedor, com interfaces e conjuntos de ferramentas próprios. Cada licença é específica do produto escolhido."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-2 lg:gap-8">
          {PRODUCTS.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} mockup={PRODUCT_MOCKUPS[p.id]} />
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-navy-900/10 bg-navy-50/60 p-5 text-center text-sm text-navy-600">
          <strong className="font-semibold text-navy-900">Importante:</strong> WaSender 6.0 e WaSenderBrasil
          são sistemas diferentes e não compartilham licença. A licença é válida apenas para o produto
          selecionado na compra — não há inclusão automática do outro sistema.
        </div>
      </div>
    </section>
  );
}

function ProductCard({
  product,
  index,
  mockup,
}: {
  product: Product;
  index: number;
  mockup: React.ReactNode;
}) {
  const { ref, visible } = useReveal();
  const accentBg = product.accent === 'wa' ? 'from-wa-500 to-wa-700' : 'from-navy-700 to-navy-900';

  return (
    <article
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} group relative flex flex-col overflow-hidden rounded-3xl bg-white p-6 shadow-soft ring-1 ring-navy-900/5 transition-all duration-500 hover:-translate-y-1 hover:shadow-card sm:p-8`}
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      <div className={`absolute -right-16 -top-16 h-40 w-40 rounded-full bg-gradient-to-br ${accentBg} opacity-[0.07] blur-2xl`} />

      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div
            className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${accentBg} text-white shadow-soft`}
          >
            <Monitor className="h-6 w-6" />
          </div>
          <div>
            <Badge tone={product.accent === 'wa' ? 'wa' : 'navy'}>{product.badge}</Badge>
          </div>
        </div>
        <span className="inline-flex flex-shrink-0 items-center gap-1 rounded-full bg-wa-500/10 px-2 py-0.5 text-[10px] font-semibold text-wa-700">
          <CircleDot className="h-3 w-3" /> Disponível
        </span>
      </div>

      <h3 className="mt-5 text-xl font-bold text-navy-900 sm:text-2xl">{product.name}</h3>
      <p className="mt-1 text-sm font-semibold text-wa-600">{product.tagline}</p>
      <p className="mt-3 text-sm leading-relaxed text-navy-600">{product.description}</p>

      {/* Visual mockup — faithful to each software's interface */}
      <div className="mt-5 min-w-0">{mockup}</div>

      <ul className="mt-5 space-y-2.5">
        {product.features.map((f) => (
          <li key={f} className="flex items-start gap-2.5 text-sm text-navy-700">
            <span className="mt-0.5 flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full bg-wa-500/15 text-wa-600">
              <Check className="h-3 w-3" strokeWidth={3} />
            </span>
            {f}
          </li>
        ))}
      </ul>

      <p className="mt-4 rounded-lg bg-navy-50/70 px-3 py-2 text-xs font-medium text-navy-600">
        Licença vendida separadamente — valide para este produto nas modalidades de 30 ou 365 dias.
      </p>

      <div className="mt-6">
        <WhatsAppButton
          size="sm"
          variant="ghost"
          className="w-full"
          message={`Olá ${BUSINESS.name}! Tenho interesse no produto ${product.name}. Pode me enviar mais informações?`}
        >
          Quero saber mais
        </WhatsAppButton>
      </div>
    </article>
  );
}

/* Mobile app — presented separately, price under consultation */
export function MobileAppSection() {
  const { ref, visible } = useReveal();
  return (
    <section id="app-mobile" className="bg-navy-50/50 py-20 lg:py-28">
      <div className="container-x">
        <SectionHeader
          eyebrow="Aplicativo Mobile"
          title="WaSender no celular"
          description="O aplicativo WaSender para Android é apresentado separadamente. Não exibimos preço — consulte disponibilidade e condições pelo WhatsApp."
        />

        <div
          ref={ref}
          className={`reveal ${visible ? 'is-visible' : ''} mt-14 grid items-center gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16`}
        >
          <div className="min-w-0">
            <span className="inline-flex items-center gap-2 rounded-full bg-wa-500/15 px-3 py-1.5 text-xs font-semibold text-wa-700">
              <Smartphone className="h-3.5 w-3.5" /> App Android
            </span>
            <h3 className="mt-4 text-2xl font-bold text-navy-900">Aplicativo WaSender para Android</h3>
            <p className="mt-3 text-sm leading-relaxed text-navy-600">
              Respostas automáticas, campanhas em massa com mídia e agendamento, fluxos de conversa e
              Kanban de contatos — direto no seu celular Android.
            </p>

            <div className="mt-6 rounded-2xl border border-navy-900/10 bg-white p-5 shadow-soft">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-navy-500">
                Valor do app
              </div>
              <div className="mt-1 flex items-center gap-2 text-2xl font-extrabold text-navy-900">
                <Smartphone className="h-6 w-6 text-wa-600" />
                Valor sob consulta
              </div>
              <p className="mt-2 text-xs text-navy-500">
                Não inventamos preço nem disponibilidade. Consulte as condições atuais do app pelo WhatsApp.
              </p>
              <a
                href={waLink(`Olá ${BUSINESS.name}! Quero consultar disponibilidade e condições do aplicativo mobile WaSender.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-navy-50 px-5 py-3.5 text-sm font-semibold text-navy-900 ring-1 ring-navy-900/10 transition hover:bg-navy-100 hover:ring-navy-900/20"
              >
                <MessageCircle className="h-4 w-4 text-wa-600" />
                Consultar disponibilidade
              </a>
            </div>
          </div>

          <div className="grid min-w-0 grid-cols-2 gap-4 sm:gap-6">
            <div className="flex flex-col items-center">
              <MockupResponderAndroid />
              <p className="mt-3 text-center text-xs font-medium text-navy-500">Respostas automáticas</p>
            </div>
            <div className="flex flex-col items-center">
              <MockupMassaAndroid />
              <p className="mt-3 text-center text-xs font-medium text-navy-500">Campanhas em massa</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
