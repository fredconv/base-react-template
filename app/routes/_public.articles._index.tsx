import { Form, Link } from 'react-router';
import { useEffect, useRef } from 'react';
import { useLoaderData, useSearchParams } from 'react-router';

import type { Route } from './+types/_public.articles._index';
import { getAllArticles } from '~/lib/article.server';
import { getArticlesConfig } from '~/lib/articles-config.server';
import { useTranslation } from 'react-i18next';
import { CACHE_TIME } from '~/lib/constants';

export async function loader({ request }: Route.LoaderArgs) {
  const url = new URL(request.url);
  const page = parseInt(url.searchParams.get('page') || '1', 10);
  const labelFilter = url.searchParams.get('label') || '';
  const searchQuery = url.searchParams.get('search') || '';

  // Charger la configuration
  const config = getArticlesConfig();

  let allArticles = await getAllArticles();

  // Filtrage par label
  if (labelFilter) {
    allArticles = allArticles.filter((article) => article.metadata.labels.includes(labelFilter));
  }

  // Filtrage par recherche (titre, tags, summary)
  if (searchQuery) {
    const query = searchQuery.toLowerCase();
    allArticles = allArticles.filter((article) => {
      const titleMatch = article.metadata.title.toLowerCase().includes(query);
      const summaryMatch = article.metadata.summary.toLowerCase().includes(query);
      const tagsMatch = article.metadata.tags.some((tag) => tag.toLowerCase().includes(query));
      return titleMatch || summaryMatch || tagsMatch;
    });
  }

  const totalArticles = allArticles.length;
  const totalPages = Math.ceil(totalArticles / config.pagination.articlesPerPage);

  // Validation de la page
  const currentPage = Math.max(1, Math.min(page, totalPages || 1));

  // Pagination
  const startIndex = (currentPage - 1) * config.pagination.articlesPerPage;
  const endIndex = startIndex + config.pagination.articlesPerPage;
  const articles = allArticles.slice(startIndex, endIndex);

  return {
    articles,
    currentPage,
    totalPages,
    totalArticles,
    labelFilter,
    searchQuery,
    availableLabels: config.labels.sort(),
  };
}

export function meta({}: Route.MetaArgs) {
  return [
    { title: 'Articles - Base React Template' },
    { name: 'description', content: 'Liste des articles du blog' },
  ];
}

export default function ArticlesIndex() {
  const {
    articles,
    currentPage,
    totalPages,
    totalArticles,
    labelFilter,
    searchQuery,
    availableLabels,
  } = useLoaderData<typeof loader>();
  const { t } = useTranslation('text');
  const [searchParams] = useSearchParams();
  const formRef = useRef<HTMLFormElement>(null);

  // Auto-submit du formulaire lors de la saisie
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (formRef.current) {
        formRef.current.requestSubmit();
      }
    }, CACHE_TIME.SEARCH_DEBOUNCE);

    return () => clearTimeout(timeoutId);
  }, [searchQuery]);

  return (
    <div className='container mx-auto px-4 py-16'>
      <div className='flex items-center justify-between mb-8'>
        <h1 className='text-4xl font-bold'>{t('common.articles')}</h1>
        <p className='text-gray-600 dark:text-gray-400'>
          {totalArticles} article{totalArticles > 1 ? 's' : ''}
        </p>
      </div>

      {/* Filtres */}
      <Form
        ref={formRef}
        method='get'
        className='mb-8 bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md'>
        <div className='grid md:grid-cols-2 gap-4'>
          {/* Filtre par label */}
          <div>
            <label
              htmlFor='label'
              className='block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2'>
              Filtrer par label
            </label>
            <select
              id='label'
              name='label'
              defaultValue={labelFilter}
              onChange={(e) => {
                if (formRef.current) {
                  formRef.current.requestSubmit();
                }
              }}
              className='w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent'>
              <option value=''>Tous les labels</option>
              {availableLabels.map((label) => (
                <option key={label} value={label}>
                  {label}
                </option>
              ))}
            </select>
          </div>

          {/* Champ de recherche */}
          <div>
            <label
              htmlFor='search'
              className='block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2'>
              Rechercher
            </label>
            <input
              type='text'
              id='search'
              name='search'
              defaultValue={searchQuery}
              placeholder='Titre, tags, résumé...'
              className='w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent'
            />
          </div>
        </div>

        {/* Bouton de réinitialisation */}
        {(labelFilter || searchQuery) && (
          <div className='mt-4 flex justify-end'>
            <Link
              to='/articles'
              className='px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors'>
              ✕ Réinitialiser les filtres
            </Link>
          </div>
        )}

        {/* Préserver la page lors du filtrage */}
        <input type='hidden' name='page' value='1' />
      </Form>

      {articles.length === 0 ? (
        <p className='text-gray-600 dark:text-gray-400'>
          {labelFilter || searchQuery
            ? 'Aucun article ne correspond à vos critères de recherche.'
            : 'Aucun article disponible pour le moment.'}
        </p>
      ) : (
        <>
          <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-6'>
            {articles.map((article) => (
              <article
                key={article.slug}
                className='@container bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow'>
                {article.metadata.headerImage && (
                  <img
                    src={article.metadata.headerImage}
                    alt={article.metadata.title}
                    className='w-full h-48 object-cover'
                    loading='lazy'
                  />
                )}

                <div className='p-6'>
                  <header className='mb-4'>
                    {article.metadata.featured && (
                      <span className='inline-block px-2 py-1 text-xs font-semibold text-blue-600 bg-blue-100 rounded mb-2'>
                        Featured
                      </span>
                    )}

                    <Link to={`/articles/${article.slug}`}>
                      <h2 className='text-2xl font-semibold mb-2 hover:text-blue-600 transition-colors'>
                        {article.metadata.title}
                      </h2>
                    </Link>

                    <div className='flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400'>
                      {article.metadata.author.avatar && (
                        <img
                          src={article.metadata.author.avatar}
                          alt={article.metadata.author.name}
                          className='w-8 h-8 rounded-full'
                        />
                      )}
                      <div>
                        <p className='font-medium'>{article.metadata.author.name}</p>
                        <time dateTime={article.metadata.dateCreated.toISOString()}>
                          {new Date(article.metadata.dateCreated).toLocaleDateString('fr-FR', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                          })}
                        </time>
                      </div>
                    </div>
                  </header>

                  <p className='text-gray-700 dark:text-gray-300 mb-4'>
                    {article.metadata.summary}
                  </p>

                  {/* Labels */}
                  {article.metadata.labels.length > 0 && (
                    <div className='flex flex-wrap gap-2 mb-3'>
                      {article.metadata.labels.map((label) => (
                        <span
                          key={label}
                          className='px-3 py-1 text-sm bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full'>
                          {label}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Tags (3 premiers) */}
                  {article.metadata.tags.length > 0 && (
                    <div className='flex flex-wrap gap-2 mb-4'>
                      {article.metadata.tags.slice(0, 4).map((tag) => (
                        <span
                          key={tag}
                          className='px-2 py-1 text-xs bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded border border-blue-200 dark:border-blue-800'>
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}

                  <Link
                    to={`/articles/${article.slug}`}
                    className='inline-block text-blue-600 hover:text-blue-700 font-medium transition-colors'>
                    Lire la suite →
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className='flex justify-center items-center gap-2 mt-12'>
              {/* Bouton Précédent */}
              <Link
                to={`/articles?${new URLSearchParams({ ...Object.fromEntries(searchParams), page: String(currentPage - 1) }).toString()}`}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  currentPage > 1
                    ? 'bg-blue-600 text-white hover:bg-blue-700'
                    : 'bg-gray-200 dark:bg-gray-700 text-gray-400 dark:text-gray-500 cursor-not-allowed'
                }`}
                aria-disabled={currentPage === 1}
                onClick={(e) => currentPage === 1 && e.preventDefault()}>
                ← Précédent
              </Link>

              {/* Numéros de page */}
              <div className='flex gap-2'>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => {
                  // Afficher les 3 premières pages, les 3 dernières, et la page courante +/- 1
                  const showPage =
                    pageNum <= 3 ||
                    pageNum > totalPages - 3 ||
                    (pageNum >= currentPage - 1 && pageNum <= currentPage + 1);

                  // Afficher les ellipses
                  const showEllipsisBefore = pageNum === 4 && currentPage > 5;
                  const showEllipsisAfter =
                    pageNum === totalPages - 3 && currentPage < totalPages - 4;

                  if (showEllipsisBefore || showEllipsisAfter) {
                    return (
                      <span key={pageNum} className='px-3 py-2 text-gray-500 dark:text-gray-400'>
                        ...
                      </span>
                    );
                  }

                  if (!showPage) return null;

                  return (
                    <Link
                      key={pageNum}
                      to={`/articles?${new URLSearchParams({ ...Object.fromEntries(searchParams), page: String(pageNum) }).toString()}`}
                      className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                        currentPage === pageNum
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                      }`}>
                      {pageNum}
                    </Link>
                  );
                })}
              </div>

              {/* Bouton Suivant */}
              <Link
                to={`/articles?${new URLSearchParams({ ...Object.fromEntries(searchParams), page: String(currentPage + 1) }).toString()}`}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  currentPage < totalPages
                    ? 'bg-blue-600 text-white hover:bg-blue-700'
                    : 'bg-gray-200 dark:bg-gray-700 text-gray-400 dark:text-gray-500 cursor-not-allowed'
                }`}
                aria-disabled={currentPage === totalPages}
                onClick={(e) => currentPage === totalPages && e.preventDefault()}>
                Suivant →
              </Link>
            </div>
          )}
        </>
      )}
    </div>
  );
}
