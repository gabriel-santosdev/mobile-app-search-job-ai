import { MOCK_JOBS } from '@/services/mock/jobs-data';
import { simulateLatency } from '@/services/mock/latency';
import { parseSearchQuery } from '@/services/mock/search-parser';
import type { Job, JobSearchResult, SearchFilters, WorkMode } from '@/types/job';
import { normalizeText } from '@/utils/format';

// Implementação simulada. Para usar uma API real, troque o corpo destas funções
// por chamadas HTTP mantendo as mesmas assinaturas: as telas não mudam.

function matchesFilters(job: Job, filters: SearchFilters) {
  if (filters.workMode && job.workMode !== filters.workMode) return false;
  if (filters.level && job.level !== filters.level) return false;
  if (filters.location && !normalizeText(job.location).includes(normalizeText(filters.location))) {
    return false;
  }
  if (filters.minSalary && (!job.salary || job.salary.max < filters.minSalary)) return false;

  if (filters.keywords.length === 0) return true;
  const haystack = normalizeText([job.title, job.company, ...job.tags].join(' '));
  return filters.keywords.every((keyword) => haystack.includes(keyword));
}

type SearchParams = {
  query: string;
  /** Filtro escolhido na tela; tem prioridade sobre a modalidade entendida no texto. */
  workMode?: WorkMode | null;
};

export async function searchJobs({ query, workMode }: SearchParams): Promise<JobSearchResult> {
  await simulateLatency();

  const filters = parseSearchQuery(query);
  if (workMode) filters.workMode = workMode;

  const jobs = MOCK_JOBS.filter((job) => matchesFilters(job, filters)).sort(
    (a, b) => b.match - a.match,
  );
  return { jobs, filters };
}

export async function getRecommendedJobs(limit = 3): Promise<Job[]> {
  await simulateLatency();
  return [...MOCK_JOBS].sort((a, b) => b.match - a.match).slice(0, limit);
}

export async function getJob(id: string): Promise<Job | null> {
  await simulateLatency(400);
  return MOCK_JOBS.find((job) => job.id === id) ?? null;
}
