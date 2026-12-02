import type { AtsAnalysis, Job, WorkMode } from '@/types/job';

// Dados de exemplo enquanto a busca com IA ainda não está conectada a uma API.
export const MOCK_JOBS: Job[] = [
  {
    id: '1',
    title: 'Desenvolvedor React Native Pleno',
    company: 'Nuvem Tech',
    location: 'São Paulo, SP',
    workMode: 'remote',
    salary: 'R$ 9.000 – R$ 12.000',
    postedAt: 'há 2 dias',
    match: 92,
    tags: ['React Native', 'TypeScript', 'Expo'],
    description:
      'Buscamos uma pessoa desenvolvedora para evoluir nosso app de finanças usado por mais de 1 milhão de clientes, trabalhando junto a design e produto.',
    requirements: [
      '3+ anos com React Native',
      'TypeScript avançado',
      'Experiência com Expo e EAS',
      'Testes automatizados',
    ],
    matchedKeywords: ['React Native', 'TypeScript', 'Expo', 'Git'],
    missingKeywords: ['Jest'],
  },
  {
    id: '2',
    title: 'Front-end Engineer',
    company: 'Loja Viva',
    location: 'Belo Horizonte, MG',
    workMode: 'hybrid',
    salary: 'R$ 8.000 – R$ 10.500',
    postedAt: 'há 1 dia',
    match: 81,
    tags: ['React', 'Next.js', 'Design System'],
    description:
      'Você vai construir a nova experiência de checkout do nosso e-commerce, com foco em performance e acessibilidade.',
    requirements: ['React e Next.js', 'CSS moderno', 'Acessibilidade (WCAG)', 'Design systems'],
    matchedKeywords: ['React', 'CSS', 'Design System'],
    missingKeywords: ['Next.js', 'WCAG'],
  },
  {
    id: '3',
    title: 'Mobile Developer (iOS/Android)',
    company: 'Saúde+',
    location: 'Recife, PE',
    workMode: 'remote',
    postedAt: 'há 4 dias',
    match: 74,
    tags: ['React Native', 'GraphQL', 'CI/CD'],
    description:
      'Ajude a levar telemedicina para todo o Brasil desenvolvendo funcionalidades do nosso app de consultas.',
    requirements: ['React Native', 'GraphQL', 'Publicação nas lojas', 'CI/CD'],
    matchedKeywords: ['React Native', 'App Store'],
    missingKeywords: ['GraphQL', 'CI/CD'],
  },
  {
    id: '4',
    title: 'Desenvolvedor Full Stack JavaScript',
    company: 'Agro Conecta',
    location: 'Curitiba, PR',
    workMode: 'onsite',
    salary: 'R$ 7.500 – R$ 9.500',
    postedAt: 'há 1 semana',
    match: 63,
    tags: ['Node.js', 'React', 'PostgreSQL'],
    description:
      'Desenvolva soluções que conectam produtores rurais a compradores, do back-end em Node.js ao front-end em React.',
    requirements: ['Node.js', 'React', 'PostgreSQL', 'Docker'],
    matchedKeywords: ['React', 'JavaScript'],
    missingKeywords: ['Node.js', 'PostgreSQL', 'Docker'],
  },
];

export const WORK_MODE_LABEL: Record<WorkMode, string> = {
  remote: 'Remoto',
  hybrid: 'Híbrido',
  onsite: 'Presencial',
};

export const SEARCH_SUGGESTIONS = [
  'Vagas remotas de React Native',
  'Front-end júnior em SP',
  'Mobile com salário acima de 10k',
  'Primeiro emprego em tecnologia',
];

export function getJobById(id: string) {
  return MOCK_JOBS.find((job) => job.id === id);
}

// Resultado simulado até a análise ATS ser feita por uma API de IA.
export const MOCK_ATS_ANALYSIS: AtsAnalysis = {
  score: 78,
  summary:
    'Seu currículo é bem lido por sistemas ATS, mas faltam palavras-chave comuns nas vagas que você procura.',
  checks: [
    {
      id: 'format',
      title: 'Formatação',
      status: 'good',
      detail: 'Layout simples, sem tabelas ou colunas que confundem o ATS.',
    },
    {
      id: 'sections',
      title: 'Seções essenciais',
      status: 'good',
      detail: 'Experiência, formação e habilidades foram encontradas.',
    },
    {
      id: 'keywords',
      title: 'Palavras-chave',
      status: 'warning',
      detail: '6 de 10 palavras-chave das vagas recomendadas aparecem no CV.',
    },
    {
      id: 'impact',
      title: 'Resultados mensuráveis',
      status: 'bad',
      detail: 'Poucas conquistas com números (%, R$, tempo economizado).',
    },
  ],
  suggestions: [
    'Adicione "Jest" e "CI/CD" na seção de habilidades, se você tiver essa experiência.',
    'Reescreva 2 ou 3 experiências com resultados em números, por exemplo: "reduzi o tempo de carregamento em 40%".',
    'Inclua um resumo profissional de 3 linhas no topo do CV.',
  ],
  keywords: {
    found: ['React Native', 'TypeScript', 'Expo', 'Git', 'React', 'CSS'],
    missing: ['Jest', 'CI/CD', 'GraphQL', 'Next.js'],
  },
};
