import { GITHUB_LINKS } from './links';

export type ServiceId = 'site' | 'landing' | 'automacao' | 'integracao';

export interface ServiceItem {
  id: ServiceId;
  number: string;
  title: string;
  shortTitle: string;
  shortSubtitle: string;
  description: string;
  deliverables: string[];
  ctaLabel: string;
}

export interface HeroTabItem {
  id: string;
  label: string;
  step: string;
  kicker: string;
  headline: string;
  summary: string;
  footerLeft: string;
  footerRight: string;
}

export type ProjectCategory = 'Todos' | 'Sistemas & SaaS' | 'Aplicações web' | 'Automações';

export interface ProjectItem {
  id: string;
  number: string;
  categoryLabel: string;
  filterCategory: Exclude<ProjectCategory, 'Todos'>;
  title: string;
  description: string;
  engineeringHighlight: string;
  tags: string[];
  repoUrl: string;
  previewType: 'fcs' | 'estock' | 'cadencia' | 'eurostore';
  statusBadge: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  deliverable: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const HERO_TABS: HeroTabItem[] = [
  {
    id: 'site',
    label: 'Produto web',
    step: '01 / 03',
    kicker: 'ENGENHARIA FRONT-END',
    headline: 'Interfaces rápidas, acessíveis e prontas para crescer.',
    summary:
      'Arquitetura limpa em React, Next.js e TypeScript com foco em performance real, responsividade e leitura sem atrito.',
    footerLeft: 'React • Next.js • TypeScript',
    footerRight: 'WCAG AA & SEO técnico',
  },
  {
    id: 'sistemas',
    label: 'Sistemas & APIs',
    step: '02 / 03',
    kicker: 'BACK-END & SEGURANÇA',
    headline: 'Dados íntegros, regras validadas e controle de acesso real.',
    summary:
      'Modelagem relacional em PostgreSQL/SQLite, autenticação JWT com RBAC, RLS em banco e validação estrita de contratos.',
    footerLeft: 'Node.js • PostgreSQL • RLS',
    footerRight: 'JWT • RBAC • Testes Vitest',
  },
  {
    id: 'automacoes',
    label: 'Automações',
    step: '03 / 03',
    kicker: 'EFICIÊNCIA OPERACIONAL',
    headline: 'Fluxos autônomos que eliminam trabalho manual repetitivo.',
    summary:
      'Bots, pipelines de publicação, webhooks e integrações leves que operam com previsibilidade e rastreabilidade.',
    footerLeft: 'Node.js CLI • Webhooks',
    footerRight: 'Logs e filas seguras',
  },
];

export const MANIFESTO_ITEMS = [
  'Arquitetura antes do código',
  'Design com intenção',
  'Autonomia de ponta a ponta',
] as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'site',
    number: '01',
    title: 'Sites & Aplicações Web',
    shortTitle: 'Site / App Web',
    shortSubtitle: 'Presença e produto digital',
    description:
      'Sites institucionais e aplicações web sob medida com código limpo, carregamento veloz e manutenção simples.',
    deliverables: [
      'Interface responsiva para celular e desktop',
      'Arquitetura modular em React / Next.js / TypeScript',
      'Performance, acessibilidade e SEO técnico',
    ],
    ctaLabel: 'Incluir no meu pedido',
  },
  {
    id: 'landing',
    number: '02',
    title: 'Landing Pages',
    shortTitle: 'Landing page',
    shortSubtitle: 'Página focada em conversão',
    description:
      'Páginas diretas ao ponto para lançar produtos, apresentar serviços ou captar demanda qualificada sem distração.',
    deliverables: [
      'Hierarquia visual orientada à decisão',
      'Copy clara sem ruído ou templates genéricos',
      'Pronta para deploy contínuo na Vercel',
    ],
    ctaLabel: 'Incluir no meu pedido',
  },
  {
    id: 'automacao',
    number: '03',
    title: 'Automações & Bots',
    shortTitle: 'Automação / Bot',
    shortSubtitle: 'Rotinas autônomas e seguras',
    description:
      'Automação de rotinas operacionais, filas de disparo e geração de pacotes prontos para canais como Telegram e WhatsApp.',
    deliverables: [
      'Mapeamento e modelagem do fluxo operacional',
      'Execução leve com dry-run e tratamento de falhas',
      'Documentação clara para operação independente',
    ],
    ctaLabel: 'Incluir no meu pedido',
  },
  {
    id: 'integracao',
    number: '04',
    title: 'Sistemas & Integrações',
    shortTitle: 'Sistema / Integração',
    shortSubtitle: 'APIs, banco e controle de acesso',
    description:
      'Sistemas de gestão sob medida conectando financeiro, estoque, agendas, APIs REST e banco de dados relacional.',
    deliverables: [
      'APIs REST com autenticação JWT e papéis (RBAC)',
      'PostgreSQL / Supabase com Row Level Security (RLS)',
      'Testes automatizados e pipeline de CI',
    ],
    ctaLabel: 'Incluir no meu pedido',
  },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'Todos',
  'Sistemas & SaaS',
  'Aplicações web',
  'Automações',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'fcs-financeiro',
    number: '01',
    categoryLabel: 'APLICAÇÃO WEB / FINTECH & SAAS',
    filterCategory: 'Aplicações web',
    title: 'FCS — Financial Control System',
    description:
      'Plataforma de gestão financeira com telemetria de fluxo de caixa, Dual Theme (Dark/Light), Repository Pattern e base arquitetural evoluída para o ecossistema FCS & Stock.',
    engineeringHighlight: 'React 19 + TypeScript + Zod + Vitest + CI GitHub Actions (0 CVEs)',
    tags: ['React 19', 'TypeScript', 'Zod', 'Vitest'],
    repoUrl: GITHUB_LINKS.fcsFinanceiro,
    previewType: 'fcs',
    statusBadge: 'ARQUITETURA SAAS • CI ATIVO',
  },
  {
    id: 'e-stock',
    number: '02',
    categoryLabel: 'SISTEMA / ESTOQUE & SEGURANÇA RBAC',
    filterCategory: 'Sistemas & SaaS',
    title: 'E-Stock — Estoque & RBAC',
    description:
      'Sistema full-stack de controle de estoque com rastreabilidade de produtos, vendas e segregação estrita de permissões por papel (Admin, Vendedor e Cliente) após hardening P0.',
    engineeringHighlight: 'Node.js + Express + Knex/SQLite + JWT com controle de acesso 403',
    tags: ['Node.js', 'Express', 'React', 'JWT & RBAC'],
    repoUrl: GITHUB_LINKS.eStock,
    previewType: 'estock',
    statusBadge: 'HARDENED P0 → FCS & STOCK',
  },
  {
    id: 'cadencia',
    number: '03',
    categoryLabel: 'SISTEMA FULL-STACK / SAÚDE & GESTÃO',
    filterCategory: 'Sistemas & SaaS',
    title: 'Cadência — Consultoria Híbrida',
    description:
      'Plataforma full-stack para gestão de alunos e treinos com Radar Anti-Evasão, construtor de treinos versionado, App do Aluno 1-Toque e isolamento total por RLS no PostgreSQL.',
    engineeringHighlight: 'Next.js App Router + Supabase PostgreSQL com RLS em 100% das tabelas',
    tags: ['Next.js', 'TypeScript', 'Tailwind v4', 'Supabase RLS'],
    repoUrl: GITHUB_LINKS.cadencia,
    previewType: 'cadencia',
    statusBadge: 'FULL-STACK • SISTEMA VIVO',
  },
  {
    id: 'eurostore-bot',
    number: '04',
    categoryLabel: 'AUTOMAÇÃO / CLI & CANAIS',
    filterCategory: 'Automações',
    title: 'Eurostore Ofertas Bot',
    description:
      'Motor de automação zero-dependências em Node.js para curadoria e publicação de ofertas com cálculo de desconto, fila segura para Telegram e pacote pronto para Status do WhatsApp.',
    engineeringHighlight: 'Node.js puro (zero dependências externas) com dry-run e fila persistida',
    tags: ['Node.js', 'CLI', 'Telegram API', 'Zero Deps'],
    repoUrl: GITHUB_LINKS.eurostoreBot,
    previewType: 'eurostore',
    statusBadge: 'AUTOMAÇÃO LEVE • PRODUÇÃO',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Entender',
    description:
      'Mapeamos o problema real, o fluxo de operação e os requisitos essenciais antes de escolher ferramentas.',
    deliverable: 'Diagnóstico de escopo e prioridades',
  },
  {
    number: '02',
    title: 'Arquitetar',
    description:
      'Definimos contratos, estrutura de dados, direção visual e marcos de entrega com total transparência.',
    deliverable: 'Arquitetura, DESIGN.md e cronograma',
  },
  {
    number: '03',
    title: 'Construir',
    description:
      'Implementação iterativa em código limpo, versionado no GitHub, com testes e prévias reais para validação.',
    deliverable: 'Código versionado e preview contínuo',
  },
  {
    number: '04',
    title: 'Publicar',
    description:
      'Deploy em produção, checagem de performance/acessibilidade e documentação clara para evolução futura.',
    deliverable: 'Deploy na nuvem e documentação viva',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'autonomia',
    question: 'Como funciona a atuação de ponta a ponta nos projetos?',
    answer:
      'Assumo desde o levantamento do problema e definição da arquitetura até o design de interface, implementação front-end/back-end, modelagem de banco de dados, testes e publicação em produção.',
  },
  {
    id: 'servico-ideal',
    question: 'Qual frente faz mais sentido para o meu momento?',
    answer:
      'Para presença e autoridade, um site ou landing page sob medida resolve rápido. Para operações que já rodam e precisam de controle ou escala, sistemas web com banco relacional e automações entregam o maior retorno.',
  },
  {
    id: 'codigo-github',
    question: 'Por que os projetos são vinculados diretamente ao GitHub?',
    answer:
      'Porque engenharia de software se comprova no código, na arquitetura e na documentação. Os repositórios permitem inspecionar decisões técnicas, testes, segurança e a evolução real de cada sistema.',
  },
  {
    id: 'envio-orcamento',
    question: 'O montador de projeto envia meus dados automaticamente?',
    answer:
      'Não. Ele funciona 100% no seu navegador para que você organize a ideia com calma, revise o escopo no Passo 3 e copie ou baixe o resumo em .txt quando quiser.',
  },
  {
    id: 'evolucao',
    question: 'É possível começar com um MVP enxuto e evoluir depois?',
    answer:
      'Sim. É exatamente como construo meus próprios produtos (como a evolução do FCS e do E-Stock para o ecossistema integrado FCS & Stock): base sólida primeiro, expansão incremental depois.',
  },
];
