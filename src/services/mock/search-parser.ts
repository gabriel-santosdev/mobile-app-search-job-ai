import type { JobLevel, SearchFilters, WorkMode } from '@/types/job';
import { normalizeText } from '@/utils/format';

// Simula o que uma IA faria: transformar texto livre em filtros estruturados.
// Com uma API real, isso vira uma chamada ao modelo de linguagem no backend.

const WORK_MODE_PATTERNS: { mode: WorkMode; pattern: RegExp }[] = [
  { mode: 'remote', pattern: /\b(remot[oa]s?|home ?office|anywhere)\b/ },
  { mode: 'hybrid', pattern: /\bhibrid[oa]s?\b/ },
  { mode: 'onsite', pattern: /\bpresencia(l|is)\b/ },
];

const LEVEL_PATTERNS: { level: JobLevel; pattern: RegExp }[] = [
  { level: 'internship', pattern: /\b(estagio|estagiari[oa]|trainee)\b/ },
  { level: 'junior', pattern: /\b(junior|jr|primeiro emprego|iniciante)\b/ },
  { level: 'mid', pattern: /\b(pleno|pl)\b/ },
  { level: 'senior', pattern: /\b(senior|sr|especialista)\b/ },
];

const LOCATIONS: { label: string; pattern: RegExp }[] = [
  { label: 'São Paulo', pattern: /\b(sao paulo|sp)\b/ },
  { label: 'Rio de Janeiro', pattern: /\b(rio de janeiro|rj)\b/ },
  { label: 'Belo Horizonte', pattern: /\b(belo horizonte|bh|mg)\b/ },
  { label: 'Curitiba', pattern: /\b(curitiba|pr)\b/ },
  { label: 'Porto Alegre', pattern: /\b(porto alegre|poa|rs)\b/ },
  { label: 'Florianópolis', pattern: /\b(florianopolis|floripa|sc)\b/ },
  { label: 'Recife', pattern: /\b(recife|pe)\b/ },
];

// "10k", "10 mil", "R$ 10.000"
const SALARY_PATTERN = /(?:r\$\s*)?(\d+(?:[.,]\d{3})*)\s*(k|mil)?\b/;

const STOPWORDS = new Set([
  'vaga', 'vagas', 'emprego', 'empregos', 'trabalho', 'oportunidade', 'oportunidades',
  'de', 'da', 'do', 'das', 'dos', 'em', 'no', 'na', 'para', 'pra', 'com', 'sem', 'e', 'ou',
  'um', 'uma', 'que', 'acima', 'mais', 'partir', 'salario', 'ganhando', 'minimo',
  'area', 'tecnologia', 'ti', 'quero', 'procuro', 'busco',
  // Termos genéricos de cargo: aparecem em quase toda busca e não ajudam a filtrar.
  'desenvolvedor', 'desenvolvedora', 'dev', 'developer', 'engenheiro', 'engenheira', 'pessoa',
]);

export function parseSearchQuery(query: string): SearchFilters {
  let text = normalizeText(query).replace(/[^\p{L}\p{N}\s$.,+#-]/gu, ' ');
  const filters: SearchFilters = { keywords: [] };

  const consume = (pattern: RegExp) => {
    text = text.replace(pattern, ' ');
  };

  for (const { mode, pattern } of WORK_MODE_PATTERNS) {
    if (pattern.test(text)) {
      filters.workMode = mode;
      consume(pattern);
      break;
    }
  }

  for (const { level, pattern } of LEVEL_PATTERNS) {
    if (pattern.test(text)) {
      filters.level = level;
      consume(pattern);
      break;
    }
  }

  for (const { label, pattern } of LOCATIONS) {
    if (pattern.test(text)) {
      filters.location = label;
      consume(pattern);
      break;
    }
  }

  const salary = text.match(SALARY_PATTERN);
  if (salary) {
    const base = Number(salary[1].replace(/[.,]/g, ''));
    const value = salary[2] ? base * 1000 : base;
    // Ignora números pequenos que não parecem salário (ex.: "3 anos").
    if (value >= 1000) {
      filters.minSalary = value;
      consume(SALARY_PATTERN);
    }
  }

  filters.keywords = text
    .split(/\s+/)
    .map((word) => word.replace(/^[.,]+|[.,]+$/g, ''))
    .filter((word) => word.length > 1 && !STOPWORDS.has(word) && !/^\d+$/.test(word));

  return filters;
}
