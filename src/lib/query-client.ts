import { QueryClient } from '@tanstack/react-query';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Dados de vagas mudam pouco: considera o cache válido por 5 minutos.
      staleTime: 5 * 60 * 1000,
      retry: 1,
    },
  },
});
