import { Monitor, Smartphone, Check, CircleDot, MessageCircle } from 'lucide-react';
import { SectionHeader, Badge } from '@/components/ui';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { useReveal } from '@/hooks/useReveal';
import { waLink } from '@/lib/utils';
import { PRODUCTS, BUSINESS, PLANS, type Product } from '@/data/site';
import { PlanCard } from '@/components/PlanCard';
import {
  MockupWindowsModern,
  MockupWindowsClassic,
  MockupResponderAndroid,
  MockupMassaAndroid,
} from '@/components/Mockups';
import { OriginalShot } from '@/components/OriginalShot';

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
          description="WaSender 6.0 e WaSenderBrasil são softwares independentes do mesmo fornecedor, com interfaces e conjuntos de ferramentas próprios. Cada produto tem sua própria licença — não há inclusão automática do outro sistema."
        />

        <div className="mt-16 space-y-20 lg:space-y-28">
          {PRODUCTS.map((product, i) => (
            <ProductVitrine key={product.id} product={product} index={i} mockup={PRODUCT_MOCKUPS[product.id]} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductVitrine({
  product,
  index,
  mockup,
}: {
  product: Product;
  index: number;
  mockup: React.ReactNode;
}) {
  const { ref, visible } = useReveal();
  const isWa = product.accent === 'wa';
  const accentBg = isWa ? 'from-wa-500 to-wa-700' : 'from-navy-700 to-navy-900';
  const flip = index % 2 === 1;

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} relative overflow-hidden rounded-3xl bg-white p-6 shadow-soft ring-1 ring-navy-900/5 sm:p-8 lg:p-10`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className={`absolute -right-20 -top-20 h-56 w-56 rounded-full bg-gradient-to-br ${accentBg} opacity-[0.06] blur-3xl`} />

      <div className={`grid items-start gap-8 lg:grid-cols-2 lg:gap-12 ${flip ? 'lg:grid-flow-dense' : ''}`}>
        {/* Visual mockup */}
        <div className={`min-w-0 ${flip ? 'lg:col-start-2 lg:row-start-1' : ''}`}>
          <div className="mb-3 flex items-center gap-2.5">
            <div
              className={`flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br ${accentBg} text-white shadow-soft`}
            >
              <Monitor className="h-5 w-5" />
            </div>
            <div className="flex items-center gap-2">
              <Badge tone={isWa ? 'wa' : 'navy'}>{product.badge}</Badge>
              <span className="inline-flex flex-shrink-0 items-center gap-1 rounded-full bg-wa-500/10 px-2 py-0.5 text-[10px] font-semibold text-wa-700">
                <CircleDot className="h-3 w-3" /> Disponível
              </span>
            </div>
          </div>
          {mockup}
          {product.id === 'wasender-6' && (
            <div className="mt-4">
              <OriginalShot
                src="/telas/wasender6/tela-1.png"
                alt="Tela original do WaSender 6.0: caixa de entrada estilo WhatsApp Web, campanhas, chatbot e ferramentas"
                width={1600}
                height={858}
                caption="Tela original do WaSender 6.0 — caixa de entrada, campanhas, chatbot e ferramentas (Windows)"
              />
            </div>
          )}
          {product.id === 'wasenderbrasil' && (
            <div className="mt-4">
              <OriginalShot
                src="/telas/wasenderbrasil/tela-1.webp"
                alt="Tela original do WaSenderBrasil: ferramentas em cartões, separadas por seção"
                width={1600}
                height={900}
                caption="Tela original do WaSenderBrasil — ferramentas em cartões (Windows)"
              />
            </div>
          )}
        </div>

        {/* Commercial content */}
        <div className={`min-w-0 ${flip ? 'lg:col-start-1 lg:row-start-1' : ''}`}>
          <h3 className="text-2xl font-bold text-navy-900 sm:text-3xl">{product.name}</h3>
          <p className="mt-1 text-base font-semibold text-wa-600">{product.tagline}</p>
          <p className="mt-4 text-sm leading-relaxed text-navy-600">{product.description}</p>

          {/* Benefits */}
          <div className="mt-5 space-y-2.5">
            {product.benefits.map((b) => (
              <div key={b} className="flex items-start gap-2.5 rounded-xl bg-navy-50/70 px-3.5 py-2.5">
                <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-wa-500/15 text-wa-600">
                  <Check className="h-3 w-3" strokeWidth={3} />
                </span>
                <span className="text-sm font-medium text-navy-800">{b}</span>
              </div>
            ))}
          </div>

          {/* Features list */}
          <div className="mt-6">
            <h4 className="text-xs font-bold uppercase tracking-wider text-navy-500">Recursos</h4>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {product.features.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-sm text-navy-700">
                  <span className="mt-0.5 flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full bg-wa-500/15 text-wa-600">
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </span>
                  {f}
                </li>
              ))}
            </ul>
          </div>

          {/* License plans */}
          <div className="mt-7">
            <h4 className="text-xs font-bold uppercase tracking-wider text-navy-500">
              Planos para {product.name}
            </h4>
            <div className="mt-3 grid gap-4 sm:grid-cols-2">
              {PLANS.map((plan, pi) => (
                <PlanCard key={plan.id} plan={plan} productName={product.name} accent={product.accent} index={pi} />
              ))}
            </div>
          </div>

          {/* Info note */}
          <p className="mt-5 rounded-lg bg-navy-50/70 px-3.5 py-2.5 text-xs font-medium text-navy-600">
            A licença é específica de {product.name} — não inclui o outro sistema. O app Android é vendido separadamente.
          </p>

          {/* Contact button */}
          <div className="mt-5">
            <WhatsAppButton
              size="md"
              variant="ghost"
              className="w-full sm:w-auto"
              message={`Olá ${BUSINESS.name}! Tenho interesse no produto ${product.name}. Pode me explicar as diferenças e os planos disponíveis?`}
            >
              Tirar dúvidas sobre o {product.name}
            </WhatsAppButton>
          </div>
        </div>
      </div>
    </div>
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
              <OriginalShot
                src="/telas/responder/tela-1.webp"
                alt="Tela original do WaSender Responder: robô de resposta automática ligado"
                width={480}
                height={800}
                caption="Tela original — Responder"
              />
              <p className="mt-3 text-center text-xs font-medium text-navy-500">Respostas automáticas</p>
            </div>
            <div className="flex flex-col items-center">
              <OriginalShot
                src="/telas/massa/tela-1.webp"
                alt="Tela original do WaSender em Massa: campanhas de disparo no Android"
                width={480}
                height={800}
                caption="Tela original — Em Massa"
              />
              <p className="mt-3 text-center text-xs font-medium text-navy-500">Campanhas em massa</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
