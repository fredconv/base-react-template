import { redirect, useLoaderData } from 'react-router';

import Navbar from '~/components/ui/Navbar';
import type { Route } from './+types/dashboard.admin.articles.edit.$slug';
import { getArticleBySlug } from '~/lib/article.server';
import { getUserById } from '~/lib/auth.server';
import { useTranslation } from 'react-i18next';

export async function loader({ request, params }: Route.LoaderArgs) {
  // Vérification de l'authentification et du rôle admin
  const cookie = request.headers.get('Cookie');
  const userId = cookie?.match(/userId=(\d+)/)?.[1];

  if (!userId) {
    return redirect('/login');
  }

  const user = getUserById(parseInt(userId));
  if (!user || user.role !== 'admin') {
    throw new Response('Accès non autorisé', { status: 403 });
  }

  const article = await getArticleBySlug(params.slug!);

  if (!article) {
    throw new Response('Article non trouvé', { status: 404 });
  }

  return {
    article,
    user,
  };
}

export function meta({ data }: Route.MetaArgs) {
  return [{ title: `Modifier ${data?.article?.metadata.title || 'Article'} - Admin` }];
}

export default function EditArticle() {
  const { article } = useLoaderData<typeof loader>();
  const { t } = useTranslation();

  return (
    <div className='min-h-screen bg-gray-50 dark:bg-gray-900'>
      <Navbar />

      <div className='container mx-auto px-4 py-8'>
        <div className='max-w-4xl mx-auto'>
          <div className='mb-6'>
            <h1 className='text-3xl font-bold text-gray-900 dark:text-white mb-2'>
              Modifier l'article
            </h1>
            <p className='text-gray-600 dark:text-gray-400'>{article.metadata.title}</p>
          </div>

          <div className='bg-white dark:bg-gray-800 rounded-lg shadow-md p-6'>
            <div className='text-center py-12'>
              <svg
                className='w-16 h-16 mx-auto text-gray-400 mb-4'
                fill='none'
                stroke='currentColor'
                viewBox='0 0 24 24'>
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth={2}
                  d='M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z'
                />
              </svg>
              <h2 className='text-xl font-semibold text-gray-900 dark:text-white mb-2'>
                Fonctionnalité d'édition
              </h2>
              <p className='text-gray-600 dark:text-gray-400 mb-6'>
                L'éditeur d'articles sera implémenté prochainement.
                <br />
                Pour l'instant, modifiez directement les fichiers Markdown dans{' '}
                <code className='bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded'>
                  content/articles/{article.slug}/
                </code>
              </p>
              <div className='space-y-2 text-sm text-left max-w-md mx-auto bg-gray-50 dark:bg-gray-700/50 p-4 rounded'>
                <p className='font-semibold text-gray-900 dark:text-white'>Informations :</p>
                <p className='text-gray-600 dark:text-gray-400'>
                  <strong>Slug :</strong> {article.slug}
                </p>
                <p className='text-gray-600 dark:text-gray-400'>
                  <strong>Statut :</strong> {article.metadata.status}
                </p>
                <p className='text-gray-600 dark:text-gray-400'>
                  <strong>Featured :</strong> {article.metadata.featured ? 'Oui' : 'Non'}
                </p>
                <p className='text-gray-600 dark:text-gray-400'>
                  <strong>Labels :</strong> {article.metadata.labels.join(', ')}
                </p>
                <p className='text-gray-600 dark:text-gray-400'>
                  <strong>Tags :</strong> {article.metadata.tags.join(', ')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
