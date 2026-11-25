import { Check, Sparkles } from 'lucide-react';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { useReveal } from '@/hooks/useReveal';
import { BUSINESS, type Plan } from '@/data/site';

export function PlanCard({
  plan,
  productName,
  accent = 'wa',
  index = 0,
}: {
  plan: Plan;
  productName: string;
  accent?: 'wa' | 'navy';
  index?: number;
}) {
  const { ref, visible } = useReveal();
  const isWa = accent === 'wa';
  const highlighted = plan.highlight;

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} relative flex flex-col overflow-hidden rounded-2xl p-5 transition-all duration-500 sm:p-6 ${
        highlighted
          ? 'bg-navy-950 text-white shadow-card ring-2 ring-wa-500'
          : 'bg-white text-navy-900 shadow-soft ring-1 ring-navy-900/10'
      }`}
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      {highlighted && (
        <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-wa-500 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-glow">
          <Sparkles className="h-3 w-3" /> Melhor custo-benefício
        </span>
      )}

      <div className={`text-sm font-semibold ${highlighted ? 'text-wa-300' : isWa ? 'text-wa-600' : 'text-navy-700'}`}>
        {plan.name}
      </div>

      {/* Daily investment — the ONLY price shown in commercial cards */}
      <div className="mt-4">
        <div className={`text-[11px] font-semibold uppercase tracking-wider ${highlighted ? 'text-wa-200' : 'text-wa-700'}`}>
          Seu investimento por dia
        </div>
        <div className={`mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl ${highlighted ? 'text-white' : 'text-navy-900'}`}>
          {plan.dailyInvestment}
        </div>
        <div className={`mt-1 text-xs ${highlighted ? 'text-navy-300' : 'text-navy-400'}`}>
          {plan.validityLabel}
        </div>
      </div>

      {plan.monthlyEquivalent && (
        <p className={`mt-3 text-xs font-semibold ${highlighted ? 'text-wa-200' : 'text-wa-700'}`}>
          {plan.monthlyEquivalent}
        </p>
      )}

      <ul className="mt-5 flex-1 space-y-2">
        {plan.features.map((f) => (
          <li key={f} className={`flex items-start gap-2.5 text-sm ${highlighted ? 'text-navy-100' : 'text-navy-700'}`}>
            <span
              className={`mt-0.5 flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full ${
                highlighted ? 'bg-wa-500/20 text-wa-300' : 'bg-wa-500/15 text-wa-600'
              }`}
            >
              <Check className="h-3 w-3" strokeWidth={3} />
            </span>
            {f}
          </li>
        ))}
      </ul>

      <div className="mt-5">
        {highlighted ? (
          <WhatsAppButton
            size="md"
            className="w-full"
            message={`Olá ${BUSINESS.name}! Quero o plano anual do ${productName} com teste grátis de 2 dias.`}
          >
            Contratar plano anual
          </WhatsAppButton>
        ) : (
          <WhatsAppButton
            size="md"
            variant="ghost"
            className="w-full"
            message={`Olá ${BUSINESS.name}! Quero o plano mensal do ${productName} com teste grátis de 2 dias.`}
          >
            Contratar plano mensal
          </WhatsAppButton>
        )}
      </div>
    </div>
  );
}
