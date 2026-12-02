import type { SalaryRange } from '@/types/job';

const currency = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
  maximumFractionDigits: 0,
});

export function formatMoney(value: number) {
  return currency.format(value);
}

export function formatSalary(salary: SalaryRange) {
  return `${formatMoney(salary.min)} – ${formatMoney(salary.max)}`;
}

export function formatFileSize(bytes?: number) {
  if (!bytes) return '';
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

/** Minúsculas e sem acentos, para comparar textos digitados pelo usuário. */
export function normalizeText(text: string) {
  return text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase();
}
