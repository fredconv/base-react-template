import {
  BlogSEOSection,
  FeaturesSection,
  OpenGraphSection,
  PaginationSection,
  SiteMetadataSection,
  TwitterSection,
} from '~/components/admin/ConfigSections';
import { Form, useLoaderData, useNavigation } from 'react-router';
import { getArticlesConfig, updateArticlesConfig } from '~/lib/articles-config.server';
import { getSiteConfig, updateSiteConfig } from '~/lib/site-config.server';

import Navbar from '~/components/ui/Navbar';
import type { Route } from './+types/dashboard.admin.config';
import { requireAdmin } from '~/lib/auth-admin.server';
import { useTranslation } from 'react-i18next';

export async function loader({ request }: Route.LoaderArgs) {
  const user = await requireAdmin(request);

  const config = getArticlesConfig();
  const siteConfig = getSiteConfig();

  return {
    config,
    siteConfig,
    user,
  };
}

export async function action({ request }: Route.ActionArgs) {
  await requireAdmin(request);

  const formData = await request.formData();
  const config = getArticlesConfig();
  const siteConfig = getSiteConfig();

  // Mise à jour de la pagination
  const articlesPerPage = parseInt(formData.get('articlesPerPage') as string);
  config.pagination.articlesPerPage = articlesPerPage;

  // Mise à jour des features
  config.features.enableComments = formData.get('enableComments') === 'on';
  config.features.enableReactions = formData.get('enableReactions') === 'on';
  config.features.enableNewsletter = formData.get('enableNewsletter') === 'on';

  // Mise à jour du SEO
  config.seo.defaultImage = formData.get('defaultImage') as string;
  config.seo.siteName = formData.get('siteName') as string;

  // Mise à jour des métadonnées du site
  siteConfig.meta.title = formData.get('metaTitle') as string;
  siteConfig.meta.description = formData.get('metaDescription') as string;
  siteConfig.meta.favicon = formData.get('metaFavicon') as string;

  siteConfig.openGraph.title = formData.get('ogTitle') as string;
  siteConfig.openGraph.description = formData.get('ogDescription') as string;
  siteConfig.openGraph.image = formData.get('ogImage') as string;
  siteConfig.openGraph.url = formData.get('ogUrl') as string;

  siteConfig.twitter.card = formData.get('twitterCard') as string;
  siteConfig.twitter.site = formData.get('twitterSite') as string;
  siteConfig.twitter.creator = formData.get('twitterCreator') as string;

  await updateArticlesConfig(config);
  await updateSiteConfig(siteConfig);

  return { success: true };
}

export function meta({}: Route.MetaArgs) {
  return [{ title: 'Admin - Configuration' }];
}

export default function AdminConfig() {
  const { config, siteConfig } = useLoaderData<typeof loader>();
  const { t } = useTranslation();
  const navigation = useNavigation();
  const isSubmitting = navigation.state === 'submitting';

  return (
    <div className='min-h-screen bg-gray-50 dark:bg-gray-900'>
      <Navbar />

      <div className='container mx-auto px-4 py-8'>
        <div className='max-w-4xl mx-auto'>
          <div className='mb-6'>
            <h1 className='text-3xl font-bold text-gray-900 dark:text-white mb-2'>Configuration</h1>
            <p className='text-gray-600 dark:text-gray-400'>
              Paramètres généraux du blog et options SEO
            </p>
          </div>

          <Form method='post' className='space-y-6'>
            <PaginationSection articlesPerPage={config.pagination.articlesPerPage} />

            <FeaturesSection
              enableComments={config.features.enableComments}
              enableReactions={config.features.enableReactions}
              enableNewsletter={config.features.enableNewsletter}
            />

            <SiteMetadataSection
              title={siteConfig.meta.title}
              description={siteConfig.meta.description}
              favicon={siteConfig.meta.favicon}
            />

            <OpenGraphSection
              title={siteConfig.openGraph.title}
              description={siteConfig.openGraph.description}
              image={siteConfig.openGraph.image}
              url={siteConfig.openGraph.url}
            />

            <TwitterSection
              card={siteConfig.twitter.card}
              site={siteConfig.twitter.site}
              creator={siteConfig.twitter.creator}
            />

            <BlogSEOSection siteName={config.seo.siteName} defaultImage={config.seo.defaultImage} />

            {/* Boutons */}
            <div className='flex justify-end gap-4'>
              <button
                type='submit'
                disabled={isSubmitting}
                className='px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed'>
                {isSubmitting ? 'Enregistrement...' : 'Enregistrer'}
              </button>
            </div>
          </Form>
        </div>
      </div>
    </div>
  );
}
