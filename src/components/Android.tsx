import { Smartphone, Check } from 'lucide-react';
import { SectionHeader } from '@/components/ui';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { useReveal } from '@/hooks/useReveal';
import { PRODUCTS } from '@/data/site';
import { MockupResponderAndroid, MockupMassaAndroid } from '@/components/Mockups';

const androidProducts = PRODUCTS.filter((p) => p.platform === 'Android');

export function Android() {
  return (
    <section id="android" className="relative overflow-hidden bg-navy-950 py-20 text-white lg:py-28">
      <div className="absolute inset-0">
        <div className="bg-grid absolute inset-0 opacity-20" />
        <div className="absolute -right-32 top-10 h-96 w-96 rounded-full bg-wa-500/15 blur-[120px]" />
      </div>
      <div className="container-x relative">
        <SectionHeader
          tone="light"
          eyebrow="Aplicativos Android"
          title="WaSender no celular: respostas e campanhas em massa"
          description="Dois aplicativos exclusivos para Android. Respostas automáticas e fluxos de conversa, ou campanhas em massa com mídia e agendamento."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-2 lg:gap-12">
          <AndroidShowcase product={androidProducts[0]} mockup={<MockupResponderAndroid />} index={0} />
          <AndroidShowcase product={androidProducts[1]} mockup={<MockupMassaAndroid />} index={1} reverse />
        </div>

        <p className="mt-10 text-center text-sm text-navy-300">
          Os aplicativos WaSender Responder e WaSender em Massa são exclusivos para Android. Não disponível para iPhone.
        </p>
      </div>
    </section>
  );
}

function AndroidShowcase({
  product,
  mockup,
  index,
  reverse,
}: {
  product: (typeof PRODUCTS)[number];
  mockup: React.ReactNode;
  index: number;
  reverse?: boolean;
}) {
  const { ref, visible } = useReveal();
  return (
    <div
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} grid items-center gap-8 min-w-0 sm:grid-cols-2 lg:gap-6`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className={`min-w-0 ${reverse ? 'sm:order-2' : ''}`}>
        <span className="inline-flex items-center gap-2 rounded-full bg-wa-500/15 px-3 py-1.5 text-xs font-semibold text-wa-300">
          <Smartphone className="h-3.5 w-3.5" /> {product.badge}
        </span>
        <h3 className="mt-4 text-2xl font-bold text-white">{product.name}</h3>
        <p className="mt-2 text-sm font-semibold text-wa-300">{product.tagline}</p>
        <p className="mt-3 text-sm leading-relaxed text-navy-200">{product.description}</p>
        <ul className="mt-5 space-y-2.5">
          {product.features.map((f) => (
            <li key={f} className="flex items-start gap-2.5 text-sm text-navy-100">
              <span className="mt-0.5 flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full bg-wa-500/20 text-wa-300">
                <Check className="h-3 w-3" strokeWidth={3} />
              </span>
              {f}
            </li>
          ))}
        </ul>
        <div className="mt-6">
          <WhatsAppButton
            size="sm"
            variant="light"
            message={`Olá! Tenho interesse no app ${product.name} para Android.`}
          >
            Quero saber mais
          </WhatsAppButton>
        </div>
      </div>
      <div className={`min-w-0 flex justify-center ${reverse ? 'sm:order-1' : ''}`}>{mockup}</div>
    </div>
  );
}
