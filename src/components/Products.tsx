import { Monitor, Smartphone, Check, CircleDot } from 'lucide-react';
import { SectionHeader, Badge } from '@/components/ui';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { useReveal } from '@/hooks/useReveal';
import { PRODUCTS, type Product } from '@/data/site';

export function Products() {
  return (
    <section id="produtos" className="bg-white py-20 lg:py-28">
      <div className="container-x">
        <SectionHeader
          eyebrow="Catálogo de produtos"
          title="Quatro sistemas WaSender, uma só plataforma"
          description="Conheça cada produto WaSender para Windows e Android. As interfaces Windows são diferentes entre si e cada licença é específica do sistema escolhido."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:gap-8">
          {PRODUCTS.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-navy-900/10 bg-navy-50/60 p-5 text-center text-sm text-navy-600">
          <strong className="font-semibold text-navy-900">Importante:</strong> WaSender Windows e WaSenderBrasil
          Windows são interfaces diferentes. A licença é válida apenas para o produto selecionado na compra —
          não há inclusão automática dos demais sistemas. Os apps Android são exclusivos para celular com Android.
        </div>
      </div>
    </section>
  );
}

function ProductCard({ product, index }: { product: Product; index: number }) {
  const { ref, visible } = useReveal();
  const isWin = product.platform === 'Windows';
  const accentBg = product.accent === 'wa' ? 'from-wa-500 to-wa-700' : 'from-navy-700 to-navy-900';

  return (
    <article
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} group relative overflow-hidden rounded-3xl bg-white p-6 shadow-soft ring-1 ring-navy-900/5 transition-all duration-500 hover:-translate-y-1 hover:shadow-card sm:p-8`}
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      <div className={`absolute -right-16 -top-16 h-40 w-40 rounded-full bg-gradient-to-br ${accentBg} opacity-[0.07] blur-2xl`} />

      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div
            className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${accentBg} text-white shadow-soft`}
          >
            {isWin ? <Monitor className="h-6 w-6" /> : <Smartphone className="h-6 w-6" />}
          </div>
          <div>
            <Badge tone={product.accent === 'wa' ? 'wa' : 'navy'}>{product.badge}</Badge>
          </div>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1.5">
        <h3 className="text-xl font-bold text-navy-900 sm:text-2xl">{product.name}</h3>
        <span className="inline-flex flex-shrink-0 items-center gap-1 rounded-full bg-wa-500/10 px-2 py-0.5 text-[10px] font-semibold text-wa-700">
          <CircleDot className="h-3 w-3" /> Disponível
        </span>
      </div>
      <p className="mt-1 text-sm font-semibold text-wa-600">{product.tagline}</p>
      <p className="mt-3 text-sm leading-relaxed text-navy-600">{product.description}</p>

      <p className="mt-4 rounded-lg bg-navy-50/70 px-3 py-2 text-xs font-medium text-navy-600">
        Licença vendida separadamente — valide para este produto nas modalidades de 30 ou 365 dias.
      </p>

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

      <div className="mt-6">
        <WhatsAppButton
          size="sm"
          variant="ghost"
          className="w-full"
          message={`Olá! Tenho interesse no produto ${product.name}. Pode me enviar mais informações?`}
        >
          Quero saber mais
        </WhatsAppButton>
      </div>
    </article>
  );
}
