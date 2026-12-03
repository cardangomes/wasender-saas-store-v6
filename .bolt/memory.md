# Project memory

## Product intent & audience

- **WaSenderBrasil / WaSender 6.0** — WhatsApp marketing tool site for the Brazilian market (pt-BR), presented as two distinct products.
- Site also includes a mobile app (Android mockups retained) and licensing plans; users care about daily-cost framing ("investimento diário").
- Strict product order: **Produto 1 = WaSenderBrasil** (top), **Produto 2 = WaSender 6.0** below; identical visual pattern for both sections.

## Brand personality & voice

- pt-BR copy; commercial but transparent tone — daily investment as hero number, total license value always visible.
- "Melhor custo-benefício" badge on annual plans; annual highlighted without hiding the monthly plan.
- PrimeePay identity must be preserved.

## Visual design & UX direction

- Preserve existing identity (colors, typography, layout); no redesign of non-pricing sections.
- Each product section: presentation → original software screenshot (enlarged, sharp) → description → plan cards → individual purchase buttons per plan.
- Screenshot click-to-zoom lightbox implemented (ESC / X / click-outside to close).
- Plan cards: daily-cost hero number, total below; monthly-equivalent context for annual (Brasil: R$ 20,58/mês).
- Do not mix screenshots between products; each uses only its own capture.
- Desktop cards side-by-side, stack on mobile; icons via lucide-react, Tailwind, `@/` alias.
- Never fabricate fake checkout/functioning screens.

## Decisions, constraints & rationale

- Pricing data: WaSenderBrasil — mensal R$ 57,00 (~R$ 1,90/dia), anual R$ 247,00 (~R$ 0,68/dia); WaSender 6.0 — mensal R$ 77,00 (~R$ 2,57/dia), anual R$ 297,00 (~R$ 0,82/dia). FAQ updated to match per-product pricing.
- Checkout, integrations, links, authentication untouched; no invented prices.
- Product/plans config lives in a data structure with `Products.tsx` consuming it (image from data).
- Old Windows mockups removed from showcase; Android app mockups kept.
- Build (vite) must pass with no errors after each change.

## Open questions & assumptions

- **Pending:** the illustrative image of the provider's checkout/plans area below each product's cards — no approved/real material exists (16 provider screens are all functioning screens). Must not be faked; awaiting user-provided capture for both products.
- Assumes existing WhatsApp CTA link carries product + plan info in message; verify endpoint if refining.
- pt-BR / BRL only; no other locales confirmed.