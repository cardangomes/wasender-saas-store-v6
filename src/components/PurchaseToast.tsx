import { useEffect, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';

export interface PurchaseEvent {
  id: string;
  productName: string;
  licenseLabel: string;
  city?: string;
  minutesAgo: number;
}

interface Props {
  events: PurchaseEvent[];
}

/**
 * Small, elegant purchase notification. Shows ONE at a time, smooth in/out,
 * never stacks. Positioned bottom-left so it never covers the floating
 * WhatsApp button (bottom-right) or any nav/buttons.
 *
 * Only renders when real purchase events are passed in. With an empty
 * array it renders nothing — no simulated sales.
 */
export function PurchaseToast({ events }: Props) {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState<Set<string>>(new Set());

  const current = events[index];

  useEffect(() => {
    if (!current || dismissed.has(current.id)) {
      if (current && dismissed.has(current.id)) {
        setIndex((i) => i + 1);
      }
      return;
    }
    setVisible(true);
    const t = setTimeout(() => {
      setVisible(false);
      setTimeout(() => setIndex((i) => i + 1), 500);
    }, 5000);
    return () => clearTimeout(t);
  }, [current, dismissed]);

  if (!current || index >= events.length || dismissed.has(current.id)) return null;

  return (
    <div
      className={`fixed bottom-4 left-4 z-30 max-w-[calc(100vw-2rem)] w-[17rem] sm:bottom-5 sm:left-5 sm:max-w-xs transition-all duration-500 ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0 pointer-events-none'
      }`}
      role="status"
      aria-live="polite"
    >
      <div className="flex items-start gap-3 rounded-2xl bg-white p-3.5 shadow-card ring-1 ring-navy-900/10">
        <span className="mt-0.5 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-wa-500/15 text-wa-600">
          <CheckCircle2 className="h-5 w-5" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-bold text-navy-900">Compra confirmada</p>
          <p className="mt-0.5 truncate text-xs text-navy-600">
            {current.productName} · {current.licenseLabel}
          </p>
          <p className="mt-0.5 text-[11px] text-navy-400">
            há {current.minutesAgo} min{current.city ? ` · ${current.city}` : ''}
          </p>
        </div>
        <button
          onClick={() => {
            setVisible(false);
            setDismissed((prev) => new Set(prev).add(current.id));
          }}
          className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full text-navy-400 hover:bg-navy-50 hover:text-navy-700"
          aria-label="Fechar notificação"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
