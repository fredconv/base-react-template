import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import type { Article } from '~/lib/schemas/article.schema';

/**
 * Clés de cache pour les queries d'articles
 */
export const articleKeys = {
  all: ['articles'] as const,
  lists: () => [...articleKeys.all, 'list'] as const,
  list: (filters?: ArticleFilters) => [...articleKeys.lists(), filters] as const,
  details: () => [...articleKeys.all, 'detail'] as const,
  detail: (slug: string) => [...articleKeys.details(), slug] as const,
};

interface ArticleFilters {
  page?: number;
  label?: string;
  search?: string;
}

/**
 * Hook pour récupérer tous les articles avec cache
 * @param filters - Filtres optionnels (pagination, label, recherche)
 */
export function useArticles(filters?: ArticleFilters) {
  return useQuery({
    queryKey: articleKeys.list(filters),
    queryFn: async () => {
      const params = new URLSearchParams();
      if (filters?.page) params.set('page', String(filters.page));
      if (filters?.label) params.set('label', filters.label);
      if (filters?.search) params.set('search', filters.search);

      const response = await fetch(`/api/articles?${params.toString()}`);
      if (!response.ok) throw new Error('Erreur lors du chargement des articles');
      return response.json() as Promise<{
        articles: Article[];
        currentPage: number;
        totalPages: number;
        totalArticles: number;
      }>;
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
  });
}

/**
 * Hook pour récupérer un article unique par slug avec cache
 * @param slug - Slug de l'article
 */
export function useArticle(slug: string | undefined) {
  return useQuery({
    queryKey: articleKeys.detail(slug || ''),
    queryFn: async () => {
      if (!slug) throw new Error('Slug requis');
      const response = await fetch(`/api/articles/${slug}`);
      if (!response.ok) throw new Error('Article non trouvé');
      return response.json() as Promise<Article>;
    },
    enabled: !!slug, // Ne lance la query que si le slug existe
    staleTime: 10 * 60 * 1000, // 10 minutes pour un article
  });
}

/**
 * Hook pour invalider le cache des articles
 * Utile après une modification/suppression
 */
export function useInvalidateArticles() {
  const queryClient = useQueryClient();

  return () => {
    queryClient.invalidateQueries({ queryKey: articleKeys.all });
  };
}

/**
 * Hook pour précharger un article (prefetch)
 * @param slug - Slug de l'article à précharger
 */
export function usePrefetchArticle() {
  const queryClient = useQueryClient();

  return (slug: string) => {
    queryClient.prefetchQuery({
      queryKey: articleKeys.detail(slug),
      queryFn: async () => {
        const response = await fetch(`/api/articles/${slug}`);
        if (!response.ok) throw new Error('Article non trouvé');
        return response.json();
      },
      staleTime: 10 * 60 * 1000,
    });
  };
}

/**
 * Hook pour mettre à jour un article (mutation)
 */
export function useUpdateArticle() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ slug, data }: { slug: string; data: Partial<Article> }) => {
      const response = await fetch(`/api/articles/${slug}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error('Erreur lors de la mise à jour');
      return response.json();
    },
    onSuccess: (_, variables) => {
      // Invalider le cache de l'article mis à jour
      queryClient.invalidateQueries({ queryKey: articleKeys.detail(variables.slug) });
      // Invalider la liste des articles
      queryClient.invalidateQueries({ queryKey: articleKeys.lists() });
    },
  });
}

/**
 * Hook pour supprimer un article (mutation)
 */
export function useDeleteArticle() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (slug: string) => {
      const response = await fetch(`/api/articles/${slug}`, {
        method: 'DELETE',
      });
      if (!response.ok) throw new Error('Erreur lors de la suppression');
      return response.json();
    },
    onSuccess: () => {
      // Invalider toute la liste des articles après suppression
      queryClient.invalidateQueries({ queryKey: articleKeys.lists() });
    },
  });
}
