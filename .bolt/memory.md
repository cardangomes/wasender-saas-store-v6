# Project memory

## Product intent & audience

- **WaSender** SaaS — WhatsApp sending/marketing tool for the Brazilian market (site in pt-BR).
- Marketing/store site with licensing plans: 30-day license, 365-day license, and a separate mobile app license.
- Target users care about daily-cost framing; transparency on total price is required before purchase.

## Brand personality & voice

- Brazilian Portuguese (pt-BR) copy; pricing language emphasizes "investimento diário" as the main sales argument.
- Tone: commercial but transparent — daily investment highlighted, total license value always visible.
- "Melhor custo-benefício" badge used for the annual plan.

## Visual design & UX direction

- Preserve existing identity: colors, typography, images, layout, and functionalities are baseline constraints — do not redesign.
- Pricing section: three cards side-by-side on desktop, stack responsively on mobile.
- Pricing card hierarchy: daily investment as primary/hero number, total license value below, optional monthly-equivalent context for annual (R$ 24,75/mês).
- Mobile app card: no price shown — "Valor sob consulta" with a discreet WhatsApp CTA for availability/conditions.
- Icons from lucide-react; Tailwind classes; `@/` import alias.

## Decisions, constraints & rationale

- Do not rebuild the site or change non-pricing sections.
- Checkout, integrations, links, authentication must remain untouched.
- Never invent a price for the mobile app license; keep it consultation-only.
- Current pricing data: 30 dias = R$ 77,00 (< R$ 2,57/dia); 365 dias = R$ 297,00 (< R$ 0,82/dia); app = sob consulta.
- Annual plan positioned as best value with badge + daily-cost highlight.
- Build (vite) must pass with no errors after changes.

## Open questions & assumptions

- Assumes an existing WhatsApp contact/CTA link exists for the app consultation card; verify endpoint if refining.
- Assumes pricing data lives in a dedicated data file/component (updated this turn); confirm exact path if future edits needed.
- Unverified: whether other locales or currency display are needed — currently pt-BR / BRL only.