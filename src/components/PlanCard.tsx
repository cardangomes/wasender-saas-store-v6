import { Check, Star, Sparkles } from 'lucide-react';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { useReveal } from '@/hooks/useReveal';
import { formatBRL } from '@/lib/utils';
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

      {/* Daily investment — principal commercial argument */}
      <div className={`mt-3 rounded-xl px-3 py-2.5 ${highlighted ? 'bg-white/10 ring-1 ring-white/15' : 'bg-wa-500/10'}`}>
        <div className={`text-[10px] font-semibold uppercase tracking-wider ${highlighted ? 'text-wa-200' : 'text-wa-700'}`}>
          Investimento diário
        </div>
        <div className={`mt-0.5 text-base font-extrabold ${highlighted ? 'text-white' : 'text-navy-900'}`}>
          {plan.dailyInvestment}
        </div>
      </div>

      {/* Total price */}
      <div className="mt-3">
        <div className="flex items-baseline gap-1">
          <span className="text-3xl font-extrabold tracking-tight sm:text-4xl">{formatBRL(plan.price)}</span>
        </div>
        <div className={`text-xs ${highlighted ? 'text-navy-300' : 'text-navy-400'}`}>
          {plan.validityLabel} · pagamento único
        </div>
      </div>

      {plan.monthlyEquivalent && (
        <div className="mt-2.5 inline-flex items-center gap-1.5 rounded-full bg-wa-500/15 px-3 py-1.5 text-xs font-semibold text-wa-300">
          <Star className="h-3.5 w-3.5" /> Equivale a {plan.monthlyEquivalent}
        </div>
      )}
      {plan.savingsNote && (
        <p className={`mt-2 text-xs font-semibold ${highlighted ? 'text-wa-200' : 'text-wa-700'}`}>
          {plan.savingsNote}
        </p>
      )}
      <p className={`mt-2 text-xs leading-relaxed ${highlighted ? 'text-navy-300' : 'text-navy-500'}`}>
        {plan.note}
      </p>

      <ul className="mt-4 flex-1 space-y-2">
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
            message={`Olá ${BUSINESS.name}! Quero a licença anual do ${productName} (R$ 297) com teste grátis de 2 dias.`}
          >
            Contratar licença anual
          </WhatsAppButton>
        ) : (
          <WhatsAppButton
            size="md"
            variant="ghost"
            className="w-full"
            message={`Olá ${BUSINESS.name}! Quero a licença mensal do ${productName} (R$ 77) com teste grátis de 2 dias.`}
          >
            Contratar licença mensal
          </WhatsAppButton>
        )}
      </div>
    </div>
  );
}
