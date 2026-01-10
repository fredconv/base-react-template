import { CACHE_TIME } from './constants';
import { QueryClient } from '@tanstack/react-query';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: CACHE_TIME.ARTICLES_STALE,
      gcTime: CACHE_TIME.ARTICLES_GC,
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});
