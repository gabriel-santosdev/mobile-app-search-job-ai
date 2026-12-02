export type WorkMode = 'remote' | 'hybrid' | 'onsite';

export type JobLevel = 'internship' | 'junior' | 'mid' | 'senior';

/** Faixa salarial mensal em reais. */
export type SalaryRange = { min: number; max: number };

export type Job = {
  id: string;
  title: string;
  company: string;
  location: string;
  workMode: WorkMode;
  level: JobLevel;
  salary?: SalaryRange;
  postedAt: string;
  /** Compatibilidade (0-100) entre o CV do usuário e a vaga, calculada pela IA. */
  match: number;
  tags: string[];
  description: string;
  requirements: string[];
  /** Palavras-chave da vaga que já aparecem no CV. */
  matchedKeywords: string[];
  /** Palavras-chave da vaga que faltam no CV. */
  missingKeywords: string[];
};

/** O que a IA entendeu de uma busca em texto livre. */
export type SearchFilters = {
  keywords: string[];
  workMode?: WorkMode;
  level?: JobLevel;
  location?: string;
  minSalary?: number;
};

export type JobSearchResult = {
  jobs: Job[];
  filters: SearchFilters;
};

export type AtsCheckStatus = 'good' | 'warning' | 'bad';

export type AtsCheck = {
  id: string;
  title: string;
  status: AtsCheckStatus;
  detail: string;
};

export type AtsAnalysis = {
  score: number;
  summary: string;
  checks: AtsCheck[];
  suggestions: string[];
  keywords: { found: string[]; missing: string[] };
};

export type ResumeFile = {
  name: string;
  uri: string;
  size?: number;
  mimeType?: string;
};
