import { WaLogo } from '@/components/ui';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { waLink } from '@/lib/utils';
import { BUSINESS } from '@/data/site';

const cols = [
  {
    title: 'Produtos',
    links: [
      { label: 'WaSender Windows', href: '#produtos' },
      { label: 'WaSenderBrasil Windows', href: '#comparativo' },
      { label: 'WaSender Responder Android', href: '#android' },
      { label: 'WaSender em Massa Android', href: '#android' },
    ],
  },
  {
    title: 'Recursos',
    links: [
      { label: 'Disparos em massa', href: '#recursos' },
      { label: 'Chatbot e automação', href: '#recursos' },
      { label: 'Kanban de atendimento', href: '#recursos' },
      { label: 'Galeria de telas', href: '#galeria' },
    ],
  },
  {
    title: 'Comprar',
    links: [
      { label: 'Licenças e valores', href: '#planos' },
      { label: 'Teste grátis 2 dias', href: '#suporte' },
      { label: 'Como funciona', href: '#como-funciona' },
      { label: 'Perguntas frequentes', href: '#faq' },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-navy-950 text-white">
      <div className="container-x py-14">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5">
              <WaLogo className="h-10 w-10" />
              <div className="leading-none">
                <div className="text-lg font-extrabold">WaSender</div>
                <div className="text-[10px] font-semibold uppercase tracking-widest text-wa-300">Brasil</div>
              </div>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-navy-300">
              Automação e gestão profissional do WhatsApp Business. Disparos, chatbot, campanhas e
              respostas automáticas para Windows e Android.
            </p>
            <div className="mt-5">
              <WhatsAppButton size="sm" variant="light" message={`Olá ${BUSINESS.name}! Quero mais informações.`}>
                {BUSINESS.whatsappDisplay}
              </WhatsAppButton>
            </div>
          </div>

          {/* Link columns */}
          {cols.map((col) => (
            <div key={col.title}>
              <h4 className="text-sm font-bold uppercase tracking-wider text-white">{col.title}</h4>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      className="text-sm text-navy-300 transition-colors hover:text-wa-300"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Business info */}
        <div className="mt-12 grid gap-4 border-t border-white/10 pt-8 sm:grid-cols-3">
          <Info label="Razão social" value={BUSINESS.name} />
          <Info label="CNPJ" value={BUSINESS.cnpj} />
          <Info label="Contato" value={BUSINESS.whatsappDisplay} />
        </div>

        {/* Bottom bar */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-navy-400 sm:flex-row">
          <p>
            {new Date().getFullYear()} {BUSINESS.name} — CNPJ {BUSINESS.cnpj}. Todos os direitos reservados.
          </p>
          <p className="text-center sm:text-right">
            WaSender é um produto de automação para WhatsApp. Não somos afiliados ao WhatsApp/Meta.
            Preços e oferta próprios da {BUSINESS.name}.
          </p>
        </div>
      </div>
    </footer>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-[10px] font-semibold uppercase tracking-wider text-navy-500">{label}</div>
      <div className="mt-0.5 text-sm font-medium text-white">{value}</div>
    </div>
  );
}
