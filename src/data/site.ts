export const WHATSAPP_NUMBER = '5522988327766';
export const WHATSAPP_DISPLAY = '+55 22 98832-7766';
export const WHATSAPP_BASE = 'https://wa.me/5522988327766';

export const BUSINESS = {
  name: 'PRIMEePAY',
  legalName: 'Cardan Gomes Negócios Digitais',
  cnpj: '46.209.585/0001-55',
  email: 'contato@primeepay.com.br',
  site: 'www.primeepay.com.br',
  whatsappDisplay: WHATSAPP_DISPLAY,
};

/* ------------------------------------------------------------------ */
/* Product license plans (shared values, scoped per product at render) */
/* Daily investment is the ONLY price shown in commercial cards.       */
/* ------------------------------------------------------------------ */

export type PlanId = 'mensal' | 'anual';

export interface Plan {
  id: PlanId;
  name: string;
  price: number;
  validityLabel: string;
  dailyInvestment: string;
  monthlyEquivalent?: string;
  highlight: boolean;
  features: string[];
}

export const PLANS: Plan[] = [
  {
    id: 'mensal',
    name: 'Plano mensal',
    price: 77,
    validityLabel: '30 dias de utilização',
    dailyInvestment: 'aproximadamente R$ 2,57 por dia',
    highlight: false,
    features: [
      'Uso do sistema por 30 dias',
      'Disparos em massa e campanhas programadas',
      'Chatbot e respostas automáticas',
      'Suporte direto por WhatsApp com a equipe PRIMEePAY',
      'Teste grátis por 2 dias — sem cartão ou Pix',
    ],
  },
  {
    id: 'anual',
    name: 'Plano anual',
    price: 297,
    validityLabel: '365 dias de utilização',
    dailyInvestment: 'aproximadamente R$ 0,81 por dia',
    monthlyEquivalent: 'Equivale a R$ 24,75 por mês',
    highlight: true,
    features: [
      'Uso do sistema por 365 dias',
      'Melhor custo-benefício',
      'Pagamento único, sem renovação automática',
      '2 dias de teste grátis antes de pagar',
      'Suporte prioritário por WhatsApp com a equipe PRIMEePAY',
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
    q: 'O que é o WaSender 6.0?',
    a: 'WaSender 6.0 é um sistema de automação para WhatsApp com interface moderna estilo WhatsApp Web, caixa de entrada em tempo real, abas de campanhas, chatbot e ferramentas de automação. É um produto para Windows, vendido separadamente.',
  },
  {
    q: 'O que é o WaSenderBrasil?',
    a: 'WaSenderBrasil é um sistema de automação para WhatsApp com interface própria, ferramentas organizadas em cards, múltiplas conexões, campanhas e Kanban para gestão visual do atendimento. É um produto para Windows, vendido separadamente.',
  },
  {
    q: 'Qual é a diferença entre os dois sistemas?',
    a: 'WaSender 6.0 tem interface moderna estilo WhatsApp Web com foco em automação e chatbot. WaSenderBrasil tem interface própria com ferramentas em cards e Kanban de atendimento. São softwares diferentes, com interfaces e conjuntos de ferramentas próprios. A licença é específica do produto escolhido.',
  },
  {
    q: 'Quais funcionalidades cada sistema oferece?',
    a: 'WaSender 6.0 oferece caixa de entrada em tempo real, abas de Conversas/Campanhas/Chatbot/Ferramentas, automação de respostas e múltiplas conexões. WaSenderBrasil oferece ferramentas em cards, múltiplas conexões simultâneas, campanhas programadas e Kanban de atendimento. As funcionalidades não são misturadas entre os sistemas.',
  },
  {
    q: 'Os sistemas funcionam em Windows?',
    a: 'Sim. WaSender 6.0 e WaSenderBrasil são sistemas para computadores com Windows. Não funcionam em iPhone, Mac ou Linux. Os aplicativos Android são produtos separados, vendidos sob consulta.',
  },
  {
    q: 'Como funciona a instalação?',
    a: 'Após a contratação, a equipe da PRIMEePAY envia o sistema e as instruções de instalação pelo WhatsApp. O processo é simples e acompanhado pelo nosso suporte. Não é necessário conhecimento técnico avançado.',
  },
  {
    q: 'Quanto custa contratar?',
    a: 'O investimento é apresentado por dia. O plano mensal custa R$ 77,00 (aproximadamente R$ 2,57 por dia), com validade de 30 dias. O plano anual custa R$ 297,00 (aproximadamente R$ 0,81 por dia), com validade de 365 dias e melhor custo-benefício. Ambos são pagamento único, sem renovação automática.',
  },
  {
    q: 'Qual é a diferença entre o plano mensal e o anual?',
    a: 'O plano mensal custa R$ 77,00 por 30 dias (aproximadamente R$ 2,57 por dia). O plano anual custa R$ 297,00 por 365 dias (aproximadamente R$ 0,81 por dia, equivalente a R$ 24,75 por mês) e oferece o melhor custo-benefício. Ambos são pagamento único, sem cobrança recorrente ou renovação automática. Os mesmos planos se aplicam a WaSender 6.0 e WaSenderBrasil.',
  },
  {
    q: 'Como funciona o suporte da PRIMEePAY?',
    a: 'A PRIMEePAY realiza o atendimento comercial e o suporte diretamente pelo WhatsApp. Desde a contratação até a instalação e o uso, nossa equipe acompanha você. O suporte não é do fornecedor do software — é prestado pela nossa operação.',
  },
  {
    q: 'Como faço para contratar?',
    a: 'Todo o atendimento e a contratação são feitos pelo WhatsApp. Clique em qualquer botão de contato desta página para iniciar a conversa com nossa equipe. Informamos os valores totais, as condições e liberamos o teste grátis de 2 dias.',
  },
  {
    q: 'Os disparos utilizam a API oficial da Meta?',
    a: 'Não. Os disparos de mensagens dos sistemas WaSender 6.0 e WaSenderBrasil não são realizados pela API oficial da Meta. Os sistemas utilizam automação sobre o WhatsApp conectado ao computador, não a API oficial do WhatsApp Business.',
  },
  {
    q: 'O sistema é homologado ou certificado pela Meta?',
    a: 'Não. Os sistemas WaSender 6.0 e WaSenderBrasil não são produtos oficiais, homologados, certificados ou endossados pela Meta ou pelo WhatsApp. São ferramentas de automação de terceiros, comercializadas pela PRIMEePAY.',
  },
  {
    q: 'Existe risco de bloqueio do WhatsApp?',
    a: 'Sim. O uso abusivo, o envio de mensagens indesejadas ou o descumprimento das políticas do WhatsApp pode resultar em restrições temporárias ou banimento do número. A PRIMEePAY não garante imunidade contra bloqueios ou banimentos. O cliente é responsável pela forma como utiliza o sistema e pelas consequências decorrentes de práticas abusivas, por sua conta e risco.',
  },
  {
    q: 'Os aplicativos Android estão incluídos?',
    a: 'Não. Os aplicativos WaSender para Android são produtos separados, apresentados com valor sob consulta. Não estão incluídos na licença de WaSender 6.0 ou WaSenderBrasil. Consulte disponibilidade e condições pelo WhatsApp.',
  },
  {
    q: 'Posso testar antes de contratar?',
    a: 'Sim. Oferecemos 2 dias de teste grátis, sem cartão de crédito e sem pagamento Pix. Solicite o teste pelo WhatsApp e informe o produto que deseja avaliar. O teste é liberado antes de qualquer contratação.',
  },
];
