import { Link, useLoaderData } from 'react-router';
import { getArticleBySlug, parseMarkdown } from '~/lib/article.server';

import type { Route } from './+types/_public.articles.$slug';
import { useAuthStore } from '~/store/authStore';

export async function loader({ params }: Route.LoaderArgs) {
  const { slug } = params;

  if (!slug) {
    throw new Response('Not Found', { status: 404 });
  }

  const article = await getArticleBySlug(slug);

  if (!article) {
    throw new Response('Article not found', { status: 404 });
  }

  // Parser le Markdown et résoudre les images
  const htmlContent = await parseMarkdown(article.content, article.slug);

  return {
    article: {
      ...article,
      htmlContent,
    },
  };
}

export function meta({ data }: Route.MetaArgs) {
  if (!data?.article) {
    return [{ title: 'Article non trouvé' }];
  }

  const { article } = data;

  return [
    { title: `${article.metadata.title} - Base React Template` },
    { name: 'description', content: article.metadata.summary },
    { property: 'og:title', content: article.metadata.title },
    { property: 'og:description', content: article.metadata.summary },
    { property: 'og:image', content: article.metadata.headerImage || '' },
    { property: 'og:type', content: 'article' },
    { property: 'article:published_time', content: article.metadata.dateCreated.toISOString() },
    { property: 'article:author', content: article.metadata.author.name },
  ];
}

export default function ArticleDetail() {
  const { article } = useLoaderData<typeof loader>();
  const { user } = useAuthStore();

  return (
    <article className='container mx-auto px-4 py-16 max-w-4xl'>
      {/* Admin Edit Button */}
      {user?.role === 'admin' && (
        <div className='mb-4 flex justify-end'>
          <Link
            to={`/dashboard/admin/articles/edit/${article.slug}`}
            className='inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-md'>
            <svg className='w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                strokeWidth={2}
                d='M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z'
              />
            </svg>
            Éditer cet article
          </Link>
        </div>
      )}

      {/* Header */}
      <header className='mb-8'>
        {article.metadata.headerImage && (
          <img
            src={article.metadata.headerImage}
            alt={article.metadata.title}
            className='w-full h-96 object-cover rounded-lg mb-6'
          />
        )}

        <div className='flex flex-wrap gap-2 mb-4'>
          {article.metadata.labels.map((label) => (
            <span
              key={label}
              className='px-3 py-1 text-sm bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 rounded-full'>
              {label}
            </span>
          ))}
        </div>

        <h1 className='text-5xl font-bold mb-4 text-gray-900 dark:text-white'>
          {article.metadata.title}
        </h1>

        <p className='text-xl text-gray-600 dark:text-gray-400 mb-6'>{article.metadata.summary}</p>

        <div className='flex items-center gap-4 pb-6 border-b border-gray-200 dark:border-gray-700'>
          {article.metadata.author.avatar && (
            <img
              src={article.metadata.author.avatar}
              alt={article.metadata.author.name}
              className='w-12 h-12 rounded-full'
            />
          )}
          <div>
            <p className='font-semibold text-gray-900 dark:text-white'>
              {article.metadata.author.name}
            </p>
            <time
              dateTime={article.metadata.dateCreated.toISOString()}
              className='text-sm text-gray-600 dark:text-gray-400'>
              {new Date(article.metadata.dateCreated).toLocaleDateString('fr-FR', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </time>
          </div>
        </div>
      </header>

      {/* Content */}
      <div
        className='prose prose-lg dark:prose-invert max-w-none
          prose-headings:font-bold prose-headings:text-gray-900 dark:prose-headings:text-white
          prose-p:text-gray-700 dark:prose-p:text-gray-300
          prose-a:text-blue-600 hover:prose-a:text-blue-700
          prose-code:bg-gray-100 dark:prose-code:bg-gray-800 prose-code:px-1 prose-code:rounded
          prose-pre:bg-gray-900 prose-pre:text-gray-100
          prose-img:rounded-lg'
        dangerouslySetInnerHTML={{ __html: article.htmlContent }}
      />

      {/* Tags */}
      {article.metadata.tags.length > 0 && (
        <div className='mt-12 pt-6 border-t border-gray-200 dark:border-gray-700'>
          <h3 className='text-lg font-semibold mb-3'>Tags</h3>
          <div className='flex flex-wrap gap-2'>
            {article.metadata.tags.map((tag) => (
              <span
                key={tag}
                className='px-3 py-1 text-sm bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded'>
                #{tag}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* CTA */}
      {article.metadata.cta && (
        <div className='mt-12 p-6 bg-blue-50 dark:bg-blue-900/20 rounded-lg text-center'>
          <a
            href={article.metadata.cta.url}
            target='_blank'
            rel='noopener noreferrer'
            className='inline-block px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors'>
            {article.metadata.cta.text}
          </a>
        </div>
      )}

      {/* Sponsor */}
      {article.metadata.sponsor && (
        <div className='mt-12 p-6 bg-gray-50 dark:bg-gray-800 rounded-lg'>
          <p className='text-sm text-gray-600 dark:text-gray-400 mb-3'>Sponsorisé par</p>
          <a
            href={article.metadata.sponsor.url}
            target='_blank'
            rel='noopener noreferrer'
            className='flex items-center gap-4'>
            {article.metadata.sponsor.logo && (
              <img
                src={article.metadata.sponsor.logo}
                alt={article.metadata.sponsor.name}
                className='h-12 w-auto'
              />
            )}
            <span className='font-semibold'>{article.metadata.sponsor.name}</span>
          </a>
        </div>
      )}
    </article>
  );
}
