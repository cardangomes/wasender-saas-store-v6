import { Check, Star, Sparkles } from 'lucide-react';
import { SectionHeader } from '@/components/ui';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { useReveal } from '@/hooks/useReveal';
import { formatBRL, waLink } from '@/lib/utils';
import { LICENSES, BUSINESS } from '@/data/site';

export function Pricing() {
  const { ref, visible } = useReveal();

  return (
    <section id="planos" className="bg-white py-20 lg:py-28">
      <div className="container-x">
        <SectionHeader
          eyebrow="Licenças e valores"
          title="Preços transparentes, sem pegadinhas"
          description="Valores próprios da WaSender Brasil. São licenças por validade — sem cobrança recorrente, sem renovação automática. Teste grátis por 2 dias, sem cartão de crédito e sem pagamento Pix."
        />

        <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''} mx-auto mt-14 grid max-w-4xl gap-6 md:grid-cols-2 md:gap-8`}>
          {LICENSES.map((lic) => (
            <div
              key={lic.id}
              className={`relative overflow-hidden rounded-3xl p-7 sm:p-8 ${
                lic.highlight
                  ? 'bg-navy-950 text-white shadow-card ring-2 ring-wa-500'
                  : 'bg-white text-navy-900 shadow-soft ring-1 ring-navy-900/10'
              }`}
            >
              {lic.highlight && (
                <span className="absolute right-5 top-5 inline-flex items-center gap-1.5 rounded-full bg-wa-500 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-glow">
                  <Sparkles className="h-3 w-3" /> Mais econômico
                </span>
              )}

              <div className={`text-sm font-semibold ${lic.highlight ? 'text-wa-300' : 'text-wa-600'}`}>
                {lic.name}
              </div>

              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-4xl font-extrabold tracking-tight">{formatBRL(lic.price)}</span>
              </div>
              <div className={`text-xs ${lic.highlight ? 'text-navy-300' : 'text-navy-400'}`}>
                {lic.validityLabel} · pagamento único
              </div>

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

              <ul className="mt-6 space-y-3">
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

              <div className="mt-7">
                {lic.highlight ? (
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
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-navy-500">
          2 dias de teste grátis em ambas as licenças. Sem cobrança automática e sem ativação automática.
        </p>
      </div>
    </section>
  );
}
