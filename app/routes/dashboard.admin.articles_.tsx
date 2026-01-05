import { Link, useLoaderData } from 'react-router';
import { formatDate, getStatusBadge } from '~/lib/formatters';
import type { Column } from '~/components/admin/DataTable';
import { DataTable } from '~/components/admin/DataTable';

import Navbar from '~/components/ui/Navbar';
import type { Route } from './+types/dashboard.admin.articles';
import { getAllArticles, type Article } from '~/lib/article.server';
import { requireAdmin } from '~/lib/auth-admin.server';
import { useMultiSelect } from '~/hooks/useMultiSelect';
import { useTranslation } from 'react-i18next';

export async function loader({ request }: Route.LoaderArgs) {
  const user = await requireAdmin(request);
  const articles = await getAllArticles();

  return {
    articles,
    user,
  };
}

export function meta({}: Route.MetaArgs) {
  return [{ title: 'Admin - Gestion des Articles' }];
}

export default function AdminArticles() {
  const { articles } = useLoaderData<typeof loader>();
  const { t } = useTranslation();
  const {
    selectedItems: selectedArticles,
    handleSelectAll,
    handleSelectItem: handleSelectArticle,
    isAllSelected,
    selectedCount,
  } = useMultiSelect(articles, (article) => article.slug);

  // Définition des colonnes pour le DataTable
  const columns: Column<Article>[] = [
    {
      key: 'date',
      header: 'Date',
      align: 'left',
      className: 'px-4 py-3 whitespace-nowrap text-sm text-gray-600 dark:text-gray-400',
      render: (article) => formatDate(article.metadata.dateCreated),
    },
    {
      key: 'title',
      header: 'Titre',
      align: 'left',
      className: 'px-4 py-3 text-sm',
      render: (article) => (
        <div>
          <Link
            to={`/articles/${article.slug}`}
            className='text-gray-900 dark:text-white font-medium hover:text-blue-600 dark:hover:text-blue-400 line-clamp-1'>
            {article.metadata.title}
          </Link>
          <p className='text-gray-500 dark:text-gray-400 text-xs line-clamp-1 mt-1'>
            {article.metadata.summary}
          </p>
        </div>
      ),
    },
    {
      key: 'author',
      header: 'Auteur',
      align: 'left',
      className: 'px-4 py-3 whitespace-nowrap text-sm',
      render: (article) => (
        <div className='flex items-center gap-2'>
          <img
            src={article.metadata.author.avatar}
            alt={article.metadata.author.name}
            className='w-6 h-6 rounded-full'
          />
          <span className='text-gray-700 dark:text-gray-300'>{article.metadata.author.name}</span>
        </div>
      ),
    },
    {
      key: 'labels',
      header: 'Labels',
      align: 'left',
      className: 'px-4 py-3 text-sm',
      render: (article) => (
        <div className='flex flex-wrap gap-1'>
          {article.metadata.labels.slice(0, 2).map((label) => (
            <span
              key={label}
              className='inline-flex items-center px-2 py-0.5 text-xs rounded-full bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300'>
              {label}
            </span>
          ))}
          {article.metadata.labels.length > 2 && (
            <span className='inline-flex items-center px-2 py-0.5 text-xs rounded-full bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300'>
              +{article.metadata.labels.length - 2}
            </span>
          )}
        </div>
      ),
    },
    {
      key: 'status',
      header: 'Statut',
      align: 'center',
      className: 'px-4 py-3 whitespace-nowrap text-center',
      render: (article) => getStatusBadge(article.metadata.status),
    },
    {
      key: 'featured',
      header: 'Featured',
      align: 'center',
      className: 'px-4 py-3 whitespace-nowrap text-center',
      render: (article) =>
        article.metadata.featured ? (
          <span className='text-yellow-500 text-lg'>⭐</span>
        ) : (
          <span className='text-gray-300 dark:text-gray-600'>—</span>
        ),
    },
  ];

  return (
    <div className='min-h-screen bg-gray-50 dark:bg-gray-900'>
      <Navbar />

      <div className='container mx-auto px-4 py-8'>
        <div className='max-w-7xl mx-auto'>
          <div className='flex justify-between items-center mb-6'>
            <div>
              <h1 className='text-3xl font-bold text-gray-900 dark:text-white mb-2'>
                Gestion des Articles
              </h1>
              <p className='text-gray-600 dark:text-gray-400'>
                {articles.length} article{articles.length > 1 ? 's' : ''} au total
                {selectedCount > 0 && (
                  <span className='ml-2 text-blue-600 dark:text-blue-400 font-semibold'>
                    ({selectedCount} sélectionné{selectedCount > 1 ? 's' : ''})
                  </span>
                )}
              </p>
            </div>
            <div className='flex gap-3'>
              {selectedCount > 0 && (
                <button className='px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition-colors flex items-center gap-2'>
                  <svg className='w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth={2}
                      d='M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16'
                    />
                  </svg>
                  Supprimer ({selectedCount})
                </button>
              )}
              <Link
                to='/dashboard/admin/articles/new'
                className='px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors flex items-center gap-2'>
                <svg className='w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth={2}
                    d='M12 4v16m8-8H4'
                  />
                </svg>
                Nouvel article
              </Link>
            </div>
          </div>

          {/* DataTable avec sélection multiple */}
          <DataTable
            items={articles}
            columns={columns}
            getItemKey={(article) => article.slug}
            emptyMessage='Aucun article trouvé'
            selectable
            selectedItems={selectedArticles}
            onSelectAll={handleSelectAll}
            onSelectItem={handleSelectArticle}
            isAllSelected={isAllSelected}
            selectedCount={selectedCount}
            rowActions={(article) => (
              <div className='flex justify-end gap-2'>
                <Link
                  to={`/dashboard/admin/articles/edit/${article.slug}`}
                  className='p-1.5 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded transition-colors'
                  title='Modifier'>
                  <svg className='w-4 h-4' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth={2}
                      d='M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z'
                    />
                  </svg>
                </Link>
                <button
                  className='p-1.5 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded transition-colors'
                  title='Supprimer'>
                  <svg className='w-4 h-4' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth={2}
                      d='M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16'
                    />
                  </svg>
                </button>
              </div>
            )}
          />
        </div>
      </div>
    </div>
  );
}
