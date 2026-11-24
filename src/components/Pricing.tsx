import { Check, Star, Sparkles, Smartphone, MessageCircle } from 'lucide-react';
import { SectionHeader } from '@/components/ui';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { useReveal } from '@/hooks/useReveal';
import { formatBRL, waLink } from '@/lib/utils';
import { LICENSES, BUSINESS, type License } from '@/data/site';

export function Pricing() {
  const { ref, visible } = useReveal();

  return (
    <section id="planos" className="bg-white py-20 lg:py-28">
      <div className="container-x">
        <SectionHeader
          eyebrow="Licenças e valores"
          title="Preços transparentes, sem pegadinhas"
          description="Os mesmos planos se aplicam a WaSender 6.0 e WaSenderBrasil. São licenças por validade — sem cobrança recorrente, sem renovação automática. Teste grátis por 2 dias, sem cartão de crédito e sem pagamento Pix."
        />

        <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''} mx-auto mt-14 grid max-w-5xl gap-6 md:grid-cols-3 md:gap-6 lg:gap-8`}>
          {LICENSES.map((lic) => (
            <LicenseCard key={lic.id} lic={lic} />
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-navy-500">
          2 dias de teste grátis nas licenças de 30 e 365 dias — válidos para WaSender 6.0 ou WaSenderBrasil. Sem cobrança automática e sem ativação automática.
        </p>
      </div>
    </section>
  );
}

function LicenseCard({ lic }: { lic: License }) {
  const isMobile = lic.id === 'mobile';

  return (
    <div
      className={`relative flex h-full flex-col overflow-hidden rounded-3xl p-6 sm:p-7 ${
        lic.highlight
          ? 'bg-navy-950 text-white shadow-card ring-2 ring-wa-500'
          : 'bg-white text-navy-900 shadow-soft ring-1 ring-navy-900/10'
      }`}
    >
      {lic.highlight && (
        <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-wa-500 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-glow">
          <Sparkles className="h-3 w-3" /> Melhor custo-benefício
        </span>
      )}

      <div className={`text-sm font-semibold ${lic.highlight ? 'text-wa-300' : 'text-wa-600'}`}>
        {lic.name}
      </div>

      {/* Daily investment — principal commercial argument */}
      {lic.dailyInvestment && (
        <div className={`mt-4 rounded-2xl px-4 py-3 ${lic.highlight ? 'bg-white/10 ring-1 ring-white/15' : 'bg-wa-500/10'}`}>
          <div className={`text-[11px] font-semibold uppercase tracking-wider ${lic.highlight ? 'text-wa-200' : 'text-wa-700'}`}>
            Investimento diário
          </div>
          <div className={`mt-0.5 text-lg font-extrabold ${lic.highlight ? 'text-white' : 'text-navy-900'}`}>
            {lic.dailyInvestment}
          </div>
        </div>
      )}

      {/* Mobile consult block */}
      {isMobile && (
        <div className="mt-4 rounded-2xl bg-navy-50/80 px-4 py-3 ring-1 ring-navy-900/10">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-navy-500">
            Valor do app
          </div>
          <div className="mt-0.5 flex items-center gap-2 text-lg font-extrabold text-navy-900">
            <Smartphone className="h-5 w-5 text-wa-600" />
            {lic.consultLabel}
          </div>
        </div>
      )}

      {/* Total price */}
      {!isMobile && lic.price !== null && (
        <div className="mt-4">
          <div className="flex items-baseline gap-1">
            <span className="text-3xl font-extrabold tracking-tight sm:text-4xl">{formatBRL(lic.price)}</span>
          </div>
          <div className={`text-xs ${lic.highlight ? 'text-navy-300' : 'text-navy-400'}`}>
            {lic.validityLabel}
          </div>
        </div>
      )}

      {isMobile && (
        <div className={`mt-3 text-xs ${lic.highlight ? 'text-navy-300' : 'text-navy-500'}`}>
          {lic.validityLabel}
        </div>
      )}

      {lic.monthlyEquivalent && (
        <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-wa-500/15 px-3 py-1.5 text-xs font-semibold text-wa-300">
          <Star className="h-3.5 w-3.5" /> Equivale a {lic.monthlyEquivalent}
        </div>
      )}
      {lic.note && (
        <p className={`mt-3 text-xs leading-relaxed ${lic.highlight ? 'text-navy-300' : 'text-navy-500'}`}>
          {lic.note}
        </p>
      )}

      <ul className="mt-5 flex-1 space-y-2.5">
        {lic.features.map((f) => (
          <li key={f} className={`flex items-start gap-2.5 text-sm ${lic.highlight ? 'text-navy-100' : 'text-navy-700'}`}>
            <span
              className={`mt-0.5 flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full ${
                lic.highlight ? 'bg-wa-500/20 text-wa-300' : 'bg-wa-500/15 text-wa-600'
              }`}
            >
              <Check className="h-3 w-3" strokeWidth={3} />
            </span>
            {f}
          </li>
        ))}
      </ul>

      <div className="mt-6">
        {isMobile ? (
          <a
            href={waLink(`Olá ${BUSINESS.name}! Quero consultar disponibilidade e condições da licença do aplicativo mobile WaSender.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-navy-50 px-5 py-3.5 text-sm font-semibold text-navy-900 ring-1 ring-navy-900/10 transition hover:bg-navy-100 hover:ring-navy-900/20"
          >
            <MessageCircle className="h-4 w-4 text-wa-600" />
            Consultar disponibilidade
          </a>
        ) : lic.highlight ? (
          <WhatsAppButton
            size="lg"
            className="w-full"
            message={`Olá ${BUSINESS.name}! Quero a licença de 365 dias do WaSender (R$ 297) com teste grátis de 2 dias.`}
          >
            Começar teste grátis
          </WhatsAppButton>
        ) : (
          <a
            href={waLink(`Olá ${BUSINESS.name}! Quero a licença de 30 dias do WaSender (R$ 77) com teste grátis de 2 dias.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center rounded-full bg-white px-7 py-4 text-base font-semibold text-navy-900 ring-1 ring-navy-900/10 transition hover:ring-navy-900/20 hover:bg-navy-50"
          >
            Começar teste grátis
          </a>
        )}
      </div>
    </div>
  );
}
