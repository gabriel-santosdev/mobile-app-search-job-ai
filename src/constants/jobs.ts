import type { JobLevel, WorkMode } from '@/types/job';

export const WORK_MODE_LABEL: Record<WorkMode, string> = {
  remote: 'Remoto',
  hybrid: 'Híbrido',
  onsite: 'Presencial',
};

export const LEVEL_LABEL: Record<JobLevel, string> = {
  internship: 'Estágio',
  junior: 'Júnior',
  mid: 'Pleno',
  senior: 'Sênior',
};

export const SEARCH_SUGGESTIONS = [
  'Vagas remotas de React Native',
  'Front-end júnior em SP',
  'Mobile com salário acima de 10k',
  'Primeiro emprego em tecnologia',
];
