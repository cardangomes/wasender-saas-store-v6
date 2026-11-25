import { AlertTriangle, Info, ShieldAlert } from 'lucide-react';
import { SectionHeader } from '@/components/ui';
import { useReveal } from '@/hooks/useReveal';

const items = [
  {
    icon: Info,
    title: 'Não utilizamos a API oficial da Meta',
    text: 'Os disparos de mensagens dos sistemas WaSender 6.0 e WaSenderBrasil não são realizados pela API oficial da Meta. Os sistemas utilizam automação sobre o WhatsApp conectado ao computador.',
  },
  {
    icon: ShieldAlert,
    title: 'Não somos homologados pela Meta',
    text: 'Os sistemas WaSender 6.0 e WaSenderBrasil não são produtos oficiais, homologados, certificados ou endossados pela Meta ou pelo WhatsApp. São ferramentas de automação de terceiros.',
  },
  {
    icon: AlertTriangle,
    title: 'Risco de bloqueio do WhatsApp',
    text: 'O uso abusivo, o envio de mensagens indesejadas ou o descumprimento das políticas do WhatsApp pode resultar em restrições temporárias ou banimento do número. A PRIMEePAY não garante imunidade contra bloqueios ou banimentos.',
  },
];

export function Transparency() {
  const { ref, visible } = useReveal();
  return (
    <section id="transparencia" className="bg-white py-20 lg:py-28">
      <div className="container-x">
        <SectionHeader
          eyebrow="Transparência"
          title="Informações importantes sobre o uso"
          description="Acreditamos em total transparência. Antes de contratar, é fundamental entender como os sistemas funcionam e quais os riscos envolvidos no uso de automação do WhatsApp."
        />

        <div
          ref={ref}
          className={`reveal ${visible ? 'is-visible' : ''} mt-12 grid gap-6 md:grid-cols-3`}
        >
          {items.map((item, i) => (
            <div
              key={item.title}
              className="rounded-2xl border border-navy-900/10 bg-navy-50/50 p-6 transition-all duration-500"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/15 text-amber-600">
                <item.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-sm font-bold text-navy-900">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-navy-600">{item.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-2xl border border-amber-500/20 bg-amber-50/60 p-6">
          <p className="text-sm leading-relaxed text-navy-700">
            <strong className="font-semibold text-navy-900">Responsabilidade do cliente:</strong> o cliente é
            responsável pela forma como utiliza o sistema e pelas consequências decorrentes de práticas abusivas,
            por sua conta e risco. A PRIMEePAY não promete bloqueio zero, proteção absoluta, entrega garantida de
            mensagens, vendas garantidas ou homologação pela Meta. Utilize os sistemas de forma responsável e em
            conformidade com as políticas do WhatsApp.
          </p>
        </div>
      </div>
    </section>
  );
}
