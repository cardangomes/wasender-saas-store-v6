import { Gift, ShieldCheck } from 'lucide-react';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { useReveal } from '@/hooks/useReveal';
import { BUSINESS } from '@/data/site';

export function TrialCTA() {
  const { ref, visible } = useReveal();
  return (
    <section className="bg-white py-16 lg:py-20">
      <div className="container-x">
        <div
          ref={ref}
          className={`reveal ${visible ? 'is-visible' : ''} relative overflow-hidden rounded-3xl bg-gradient-to-br from-wa-500 to-wa-700 px-6 py-12 text-center text-white shadow-card sm:px-12 lg:py-16`}
        >
          <div className="bg-grid absolute inset-0 opacity-20" />
          <div className="relative">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 backdrop-blur">
              <Gift className="h-7 w-7" />
            </div>
            <h2 className="mt-6 text-balance text-3xl font-extrabold leading-tight sm:text-4xl">
              Teste grátis por 2 dias. Sem cartão. Sem Pix.
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-wa-50/90">
              Solicite seu teste pelo WhatsApp e use a licença escolhida por 2 dias sem nenhum pagamento
              antecipado. Ative sua licença somente se gostar.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <WhatsAppButton
                variant="ghost"
                size="lg"
                className="!bg-white !text-wa-700 hover:!bg-wa-50"
                message={`Olá ${BUSINESS.name}! Quero solicitar o teste grátis de 2 dias do WaSender.`}
              >
                Solicitar meu teste grátis
              </WhatsAppButton>
              <span className="inline-flex items-center gap-2 text-sm font-medium text-wa-50/90">
                <ShieldCheck className="h-4 w-4" /> Sem cobrança ou renovação automática
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
