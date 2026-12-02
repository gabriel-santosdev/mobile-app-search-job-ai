import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';

import { analyzeResume } from '@/services/resume-service';
import type { AtsAnalysis, ResumeFile } from '@/types/job';

type ResumeStatus = 'idle' | 'analyzing' | 'done' | 'error';

type ResumeContextValue = {
  file: ResumeFile | null;
  analysis: AtsAnalysis | null;
  status: ResumeStatus;
  analyze: (file: ResumeFile) => Promise<void>;
  clear: () => void;
};

const ResumeContext = createContext<ResumeContextValue | null>(null);

export function ResumeProvider({ children }: { children: ReactNode }) {
  const [file, setFile] = useState<ResumeFile | null>(null);
  const [analysis, setAnalysis] = useState<AtsAnalysis | null>(null);
  const [status, setStatus] = useState<ResumeStatus>('idle');

  const analyze = useCallback(async (picked: ResumeFile) => {
    setFile(picked);
    setAnalysis(null);
    setStatus('analyzing');
    try {
      setAnalysis(await analyzeResume(picked));
      setStatus('done');
    } catch {
      setStatus('error');
    }
  }, []);

  const clear = useCallback(() => {
    setFile(null);
    setAnalysis(null);
    setStatus('idle');
  }, []);

  const value = useMemo(
    () => ({ file, analysis, status, analyze, clear }),
    [file, analysis, status, analyze, clear],
  );

  return <ResumeContext.Provider value={value}>{children}</ResumeContext.Provider>;
}

export function useResume() {
  const context = useContext(ResumeContext);
  if (!context) {
    throw new Error('useResume precisa estar dentro de <ResumeProvider>');
  }
  return context;
}
