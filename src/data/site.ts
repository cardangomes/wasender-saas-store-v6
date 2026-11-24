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

/* ------------------------------------------------------------------ */
/* Product license plans (shared values, scoped per product at render) */
/* ------------------------------------------------------------------ */

export type PlanId = 'mensal' | 'anual';

export interface Plan {
  id: PlanId;
  name: string;
  price: number;
  validityLabel: string;
  dailyInvestment: string;
  monthlyEquivalent?: string;
  savingsNote?: string;
  note: string;
  highlight: boolean;
  features: string[];
}

export const PLANS: Plan[] = [
  {
    id: 'mensal',
    name: 'Licença mensal',
    price: 77,
    validityLabel: '30 dias de utilização',
    dailyInvestment: 'menos de R$ 2,57 por dia',
    note: 'Valor total da licença: R$ 77,00 por 30 dias.',
    highlight: false,
    features: [
      'Uso do sistema por 30 dias',
      'Disparos em massa e campanhas programadas',
      'Chatbot e respostas automáticas',
      'Suporte por WhatsApp',
      'Teste grátis por 2 dias — sem cartão ou Pix',
    ],
  },
  {
    id: 'anual',
    name: 'Licença anual',
    price: 297,
    validityLabel: '365 dias de utilização',
    dailyInvestment: 'aproximadamente R$ 0,81 por dia',
    monthlyEquivalent: 'R$ 24,75/mês',
    savingsNote: 'Economia de R$ 196 em relação a 12 licenças mensais',
    note: 'Valor total da licença: R$ 297,00 por 365 dias.',
    highlight: true,
    features: [
      'Uso do sistema por 365 dias',
      'Economia equivalente a R$ 24,75 por mês',
      'Pagamento único, sem renovação automática',
      '2 dias de teste grátis antes de pagar',
      'Suporte prioritário por WhatsApp',
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Products                                                            */
/* ------------------------------------------------------------------ */

export interface Product {
  id: string;
  name: string;
  platform: 'Windows' | 'Android';
  tagline: string;
  description: string;
  badge: string;
  benefits: string[];
  features: string[];
  accent: 'wa' | 'navy';
}

export const PRODUCTS: Product[] = [
  {
    id: 'wasender-6',
    name: 'WaSender 6.0',
    platform: 'Windows',
    tagline: 'Interface moderna e automação avançada',
    description:
      'Sistema com interface moderna estilo WhatsApp Web, caixa de entrada em tempo real, abas de campanhas, chatbot e ferramentas de automação — tudo em um painel renovado.',
    badge: 'Versão 6.0',
    benefits: [
      'Atendimento em tempo real com caixa de entrada estilo WhatsApp Web',
      'Automação de respostas e fluxos de chatbot integrados',
      'Abas de Conversas, Campanhas, Chatbot e Ferramentas no mesmo painel',
    ],
    features: [
      'Caixa de entrada estilo WhatsApp Web com conversas em tempo real',
      'Abas de Campanhas, Chatbot e Ferramentas',
      'Automação de respostas e fluxos de chatbot',
      'Múltiplas conexões no mesmo painel',
      'Gestão de contatos e etiquetas',
    ],
    accent: 'wa',
  },
  {
    id: 'wasenderbrasil',
    name: 'WaSenderBrasil',
    platform: 'Windows',
    tagline: 'Interface própria e ferramentas completas',
    description:
      'Sistema com interface própria e conjunto de ferramentas organizadas em cards, múltiplas conexões, campanhas e Kanban para gestão visual do atendimento.',
    badge: 'Interface própria',
    benefits: [
      'Gestão visual de atendimento com Kanban de negócios',
      'Ferramentas organizadas em cards para acesso rápido',
      'Múltiplas conexões simultâneas e campanhas programadas',
    ],
    features: [
      'Ferramentas organizadas em cards',
      'Múltiplas conexões simultâneas',
      'Campanhas e disparos programados',
      'Kanban de atendimento e negócios',
      'Gestão visual de leads e clientes',
    ],
    accent: 'navy',
  },
];

export const FAQS: { q: string; a: string }[] = [
  {
    q: 'WaSender 6.0 e WaSenderBrasil são a mesma coisa?',
    a: 'Não. WaSender 6.0 e WaSenderBrasil são sistemas diferentes — o 6.0 tem interface moderna estilo WhatsApp Web com automação, e o WaSenderBrasil tem interface própria com ferramentas em cards e Kanban. A licença é específica do sistema escolhido na compra.',
  },
  {
    q: 'Os dois produtos Windows estão incluídos em uma licença?',
    a: 'Não. WaSender 6.0 e WaSenderBrasil são vendidos separadamente, cada um com sua própria licença. Na contratação você escolhe qual sistema deseja utilizar, e a licença vale apenas para esse produto.',
  },
  {
    q: 'Como funciona o teste grátis de 2 dias?',
    a: 'Você solicita o teste pelo WhatsApp e liberamos 2 dias de uso da licença escolhida. Não pedimos cartão de crédito nem pagamento Pix para iniciar o teste.',
  },
  {
    q: 'Qual a diferença entre a licença mensal e a anual?',
    a: 'A licença mensal custa R$ 77,00 (30 dias, menos de R$ 2,57 por dia). A licença anual custa R$ 297,00 (365 dias, aproximadamente R$ 0,81 por dia) — equivalente a R$ 24,75 por mês, com pagamento único e validade de um ano. Ambas se aplicam igualmente ao WaSender 6.0 e ao WaSenderBrasil. São períodos de validade, sem cobrança recorrente ou renovação automática.',
  },
  {
    q: 'A licença renova automaticamente?',
    a: 'Não. As licenças têm prazo de validade fixo (30 ou 365 dias) e não há renovação ou cobrança automática. Ao expirar, você decide se quer renovar pelo WhatsApp.',
  },
  {
    q: 'E o aplicativo mobile, quanto custa?',
    a: 'O aplicativo WaSender para Android é apresentado separadamente, com valor sob consulta. Não inventamos preço nem disponibilidade — consulte pelo WhatsApp para saber as condições atuais.',
  },
  {
    q: 'Como faço para comprar ou tirar dúvidas?',
    a: 'Todo o atendimento, compra e suporte são feitos pelo WhatsApp. Clique em qualquer botão de contato para iniciar a conversa com nossa equipe.',
  },
];
