import type { ThemeColor } from '@/constants/theme';

type ScoreTone = { color: ThemeColor; background: ThemeColor; label: string };

/** Cor e rótulo de uma nota de 0 a 100 (compatibilidade com a vaga ou nota ATS). */
export function getScoreTone(score: number): ScoreTone {
  if (score >= 80) return { color: 'success', background: 'successMuted', label: 'Excelente' };
  if (score >= 60) return { color: 'warning', background: 'warningMuted', label: 'Bom' };
  return { color: 'danger', background: 'dangerMuted', label: 'Precisa melhorar' };
}
