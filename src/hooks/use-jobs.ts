import { keepPreviousData, useQuery } from '@tanstack/react-query';

import { getJob, getRecommendedJobs, searchJobs } from '@/services/jobs-service';
import type { WorkMode } from '@/types/job';

// Chaves do cache: buscas iguais reaproveitam o resultado em vez de "chamar a API" de novo.
export const jobKeys = {
  all: ['jobs'] as const,
  search: (query: string, workMode: WorkMode | null) =>
    [...jobKeys.all, 'search', { query, workMode }] as const,
  recommended: () => [...jobKeys.all, 'recommended'] as const,
  detail: (id: string) => [...jobKeys.all, 'detail', id] as const,
};

export function useJobSearch(query: string, workMode: WorkMode | null) {
  return useQuery({
    queryKey: jobKeys.search(query, workMode),
    queryFn: () => searchJobs({ query, workMode }),
    // Mantém a lista anterior na tela enquanto a nova busca carrega.
    placeholderData: keepPreviousData,
  });
}

export function useRecommendedJobs() {
  return useQuery({
    queryKey: jobKeys.recommended(),
    queryFn: () => getRecommendedJobs(),
  });
}

export function useJob(id: string) {
  return useQuery({
    queryKey: jobKeys.detail(id),
    queryFn: () => getJob(id),
  });
}
