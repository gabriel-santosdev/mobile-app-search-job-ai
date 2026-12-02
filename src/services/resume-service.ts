import { hashString, simulateLatency } from '@/services/mock/latency';
import type { AtsAnalysis, AtsCheck, ResumeFile } from '@/types/job';

// Análise ATS simulada. O resultado depende do nome do arquivo, então o mesmo CV
// sempre recebe a mesma nota e CVs diferentes recebem notas diferentes.
// Para usar IA de verdade, envie o arquivo ao backend e devolva o mesmo formato.

const KEYWORD_POOL = [
  'React Native', 'TypeScript', 'JavaScript', 'Expo', 'Git',
  'React', 'Jest', 'CI/CD', 'GraphQL', 'Node.js',
];

function isDocx(file: ResumeFile) {
  return file.mimeType?.includes('word') || /\.docx?$/i.test(file.name);
}

function buildChecks(score: number, file: ResumeFile, foundCount: number): AtsCheck[] {
  return [
    isDocx(file)
      ? {
          id: 'format',
          title: 'Formato do arquivo',
          status: 'warning',
          detail: 'Arquivos Word podem perder a formatação em alguns ATS. Prefira enviar em PDF.',
        }
      : {
          id: 'format',
          title: 'Formato do arquivo',
          status: 'good',
          detail: 'PDF com texto selecionável, lido sem problemas pelos sistemas ATS.',
        },
    {
      id: 'sections',
      title: 'Seções essenciais',
      status: score >= 60 ? 'good' : 'warning',
      detail:
        score >= 60
          ? 'Experiência, formação e habilidades foram encontradas.'
          : 'Não encontramos uma seção clara de habilidades.',
    },
    {
      id: 'keywords',
      title: 'Palavras-chave',
      status: foundCount >= 8 ? 'good' : foundCount >= 6 ? 'warning' : 'bad',
      detail: `${foundCount} de ${KEYWORD_POOL.length} palavras-chave das vagas recomendadas aparecem no CV.`,
    },
    {
      id: 'impact',
      title: 'Resultados mensuráveis',
      status: score >= 85 ? 'good' : score >= 70 ? 'warning' : 'bad',
      detail:
        score >= 85
          ? 'Boa parte das experiências mostra resultados com números.'
          : 'Poucas conquistas com números (%, R$, tempo economizado).',
    },
  ];
}

function buildSuggestions(checks: AtsCheck[], missing: string[]) {
  const suggestions: string[] = [];
  if (missing.length > 0) {
    suggestions.push(
      `Se você tiver experiência com ${missing.slice(0, 2).join(' e ')}, inclua na seção de habilidades.`,
    );
  }
  if (checks.find((check) => check.id === 'impact')?.status !== 'good') {
    suggestions.push(
      'Reescreva 2 ou 3 experiências com resultados em números, por exemplo: "reduzi o tempo de carregamento em 40%".',
    );
  }
  if (checks.find((check) => check.id === 'format')?.status !== 'good') {
    suggestions.push('Exporte o currículo em PDF antes de se candidatar.');
  }
  suggestions.push('Inclua um resumo profissional de 3 linhas no topo do CV.');
  return suggestions;
}

export async function analyzeResume(file: ResumeFile): Promise<AtsAnalysis> {
  await simulateLatency(1800);

  const score = 55 + (hashString(file.name) % 38); // de 55 a 92
  const foundCount = Math.min(KEYWORD_POOL.length, Math.round(score / 10));
  const found = KEYWORD_POOL.slice(0, foundCount);
  const missing = KEYWORD_POOL.slice(foundCount);
  const checks = buildChecks(score, file, foundCount);

  const summary =
    score >= 80
      ? 'Seu currículo é bem lido por sistemas ATS. Pequenos ajustes podem deixá-lo ainda melhor.'
      : score >= 65
        ? 'Seu currículo é lido pelos sistemas ATS, mas faltam palavras-chave comuns nas vagas que você procura.'
        : 'Seu currículo pode ser descartado por filtros automáticos. Veja as sugestões abaixo.';

  return {
    score,
    summary,
    checks,
    suggestions: buildSuggestions(checks, missing),
    keywords: { found, missing },
  };
}
