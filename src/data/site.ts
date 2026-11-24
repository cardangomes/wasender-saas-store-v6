export const WHATSAPP_NUMBER = '5522988327766';
export const WHATSAPP_DISPLAY = '+55 22 98832-7766';
export const WHATSAPP_BASE = 'https://wa.me/5522988327766';

export const BUSINESS = {
  name: 'WaSender Brasil',
  cnpj: '46.209.585/0001-55',
  email: 'contato@wasenderbrasil.net',
  site: 'wasenderbrasil.net',
  whatsappDisplay: WHATSAPP_DISPLAY,
};

export type LicenseId = '30dias' | '365dias' | 'mobile';

export interface License {
  id: LicenseId;
  name: string;
  price: number | null;
  validityLabel: string;
  periodSuffix: string;
  dailyInvestment?: string;
  monthlyEquivalent?: string;
  note?: string;
  highlight: boolean;
  features: string[];
  consultLabel?: string;
}

export const LICENSES: License[] = [
  {
    id: '30dias',
    name: 'Licença de 30 dias',
    price: 77,
    validityLabel: 'Validade: 30 dias · pagamento único',
    periodSuffix: '/30 dias',
    dailyInvestment: 'menos de R$ 2,57 por dia',
    note: 'Valor total da licença: R$ 77,00 por 30 dias.',
    highlight: false,
    features: [
      'Uso do sistema WaSender adquirido por 30 dias',
      'Disparos em massa e campanhas programadas',
      'Chatbot e respostas automáticas',
      'Suporte por WhatsApp',
      'Teste grátis por 2 dias — sem cartão ou Pix',
    ],
  },
  {
    id: '365dias',
    name: 'Licença de 365 dias',
    price: 297,
    validityLabel: 'Validade: 365 dias · pagamento único',
    periodSuffix: '/365 dias',
    dailyInvestment: 'menos de R$ 0,82 por dia',
    monthlyEquivalent: 'R$ 24,75/mês',
    note: 'Valor total da licença: R$ 297,00 por 365 dias.',
    highlight: true,
    features: [
      'Uso do sistema WaSender adquirido por 365 dias',
      'Economia equivalente a R$ 24,75 por mês',
      'Pagamento único, sem renovação automática',
      '2 dias de teste grátis antes de pagar',
      'Suporte prioritário por WhatsApp',
    ],
  },
  {
    id: 'mobile',
    name: 'Licença do Aplicativo Mobile',
    price: null,
    validityLabel: 'Disponibilidade e condições sob consulta',
    periodSuffix: '',
    consultLabel: 'Valor sob consulta',
    note: 'Consulte disponibilidade e condições do app Android pelo WhatsApp.',
    highlight: false,
    features: [
      'Aplicativo WaSender para Android',
      'Respostas automáticas e campanhas pelo celular',
      'Condições comerciais personalizadas',
      'Atendimento direto com nossa equipe',
    ],
  },
];

export interface Product {
  id: string;
  name: string;
  platform: 'Windows' | 'Android';
  tagline: string;
  description: string;
  badge: string;
  features: string[];
  accent: 'wa' | 'navy';
}

export const PRODUCTS: Product[] = [
  {
    id: 'wasender-windows',
    name: 'WaSender Windows',
    platform: 'Windows',
    tagline: 'Interface estilo WhatsApp Web',
    description:
      'Sistema completo com caixa de entrada estilo WhatsApp Web, abas de campanhas, chatbot e ferramentas — tudo em um painel renovado.',
    badge: 'Interface redesignada',
    features: [
      'Caixa de entrada estilo WhatsApp Web com conversas em tempo real',
      'Abas de Campanhas, Chatbot e Ferramentas',
      'Múltiplas conexões no mesmo painel',
      'Gestão de contatos e etiquetas',
    ],
    accent: 'wa',
  },
  {
    id: 'wasenderbrasil-windows',
    name: 'WaSenderBrasil Windows',
    platform: 'Windows',
    tagline: 'Interface clássica em cards',
    description:
      'Versão clássica com ferramentas organizadas em cards, múltiplas conexões, campanhas e Kanban para gestão visual do atendimento.',
    badge: 'Interface clássica',
    features: [
      'Ferramentas organizadas em cards',
      'Múltiplas conexões simultâneas',
      'Campanhas e disparos programados',
      'Kanban de atendimento e negócios',
    ],
    accent: 'navy',
  },
  {
    id: 'wasender-responder-android',
    name: 'WaSender Responder Android',
    platform: 'Android',
    tagline: 'Respostas automáticas no celular',
    description:
      'App Android com respostas automáticas, regras por palavras-chave, fluxos de conversa e Kanban de contatos — direto no seu celular.',
    badge: 'App Android',
    features: [
      'Respostas automáticas personalizadas',
      'Regras por palavras-chave',
      'Fluxos de conversa automatizados',
      'Kanban de contatos no celular',
    ],
    accent: 'wa',
  },
  {
    id: 'wasender-massa-android',
    name: 'WaSender em Massa Android',
    platform: 'Android',
    tagline: 'Campanhas em massa no celular',
    description:
      'App Android para campanhas em massa com texto, imagens, vídeos, áudio, documentos e agendamento — tudo pelo celular.',
    badge: 'App Android',
    features: [
      'Disparos de texto, imagens, vídeos, áudio e documentos',
      'Agendamento de campanhas',
      'Listas e contatos de forma simples',
      'Gestão de campanhas pelo celular',
    ],
    accent: 'navy',
  },
];

export const FAQS: { q: string; a: string }[] = [
  {
    q: 'Os dois sistemas Windows são a mesma coisa?',
    a: 'Não. WaSender Windows e WaSenderBrasil Windows são interfaces diferentes — uma estilo WhatsApp Web e outra em cards clássicos. A licença é específica do sistema escolhido na compra.',
  },
  {
    q: 'Todos os produtos estão incluídos em uma licença?',
    a: 'Não. Cada produto é vendido separadamente com sua própria licença. Na contratação você escolhe qual sistema Windows e/ou app Android deseja utilizar, e a licença vale apenas para esse produto.',
  },
  {
    q: 'Como funciona o teste grátis de 2 dias?',
    a: 'Você solicita o teste pelo WhatsApp e liberamos 2 dias de uso da licença escolhida. Não pedimos cartão de crédito nem pagamento Pix para iniciar o teste.',
  },
  {
    q: 'Qual a diferença entre a licença de 30 e a de 365 dias?',
    a: 'A licença de 30 dias custa R$ 77,00. A licença de 365 dias custa R$ 297,00 — equivalente a R$ 24,75 por mês, com pagamento único e validade de um ano. São períodos de validade da licença, sem cobrança recorrente ou renovação automática.',
  },
  {
    q: 'A licença renova automaticamente?',
    a: 'Não. As licenças têm prazo de validade fixo (30 ou 365 dias) e não há renovação ou cobrança automática. Ao expirar, você decide se quer renovar pelo WhatsApp.',
  },
  {
    q: 'Os apps Android funcionam em iPhone?',
    a: 'Não. Os aplicativos WaSender Responder e WaSender em Massa são exclusivos para Android. Os sistemas Windows funcionam em computadores com Windows.',
  },
  {
    q: 'Como faço para comprar ou tirar dúvidas?',
    a: 'Todo o atendimento, compra e suporte são feitos pelo WhatsApp. Clique em qualquer botão de contato para iniciar a conversa com nossa equipe.',
  },
];
