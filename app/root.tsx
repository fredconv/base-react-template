import './globals.css';

import { Links, Meta, Outlet, Scripts, ScrollRestoration, useLoaderData } from 'react-router';
import { defaultLanguage, initI18n } from '~/lib/i18n/config';

import { QueryClientProvider } from '@tanstack/react-query';
import type { Route } from './+types/root';
import { getSiteConfig } from '~/lib/site-config.server';
import { getUserById } from '~/lib/auth.server';
import { queryClient } from '~/lib/query-client';
import { useAuthStore } from '~/store/authStore';
import { useEffect } from 'react';

export async function loader({ request }: Route.LoaderArgs) {
  // Détection de la langue via URL ou Header
  const url = new URL(request.url);
  const langParam = url.searchParams.get('lang');
  const acceptLanguage = request.headers.get('Accept-Language');

  const detectedLang = langParam || acceptLanguage?.split(',')[0]?.split('-')[0] || defaultLanguage;

  // Initialiser i18n côté serveur
  initI18n(detectedLang);

  // Récupérer l'utilisateur depuis le cookie
  const cookieHeader = request.headers.get('Cookie');
  const userId = cookieHeader
    ?.split(';')
    .find((c) => c.trim().startsWith('userId='))
    ?.split('=')[1];

  const user = userId ? getUserById(userId) : null;

  // Récupérer la configuration du site
  const siteConfig = getSiteConfig();

  return {
    language: detectedLang,
    user,
    siteConfig,
  };
}

export function meta({ data }: Route.MetaArgs) {
  if (!data?.siteConfig) {
    return [
      { title: 'Base React Template' },
      { name: 'description', content: 'Un template React moderne' },
    ];
  }

  const { siteConfig } = data;

  return [
    { title: siteConfig.meta.title },
    { name: 'description', content: siteConfig.meta.description },
    { property: 'og:title', content: siteConfig.openGraph.title },
    { property: 'og:description', content: siteConfig.openGraph.description },
    { property: 'og:image', content: siteConfig.openGraph.image },
    { property: 'og:url', content: siteConfig.openGraph.url },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: siteConfig.twitter.card },
    { name: 'twitter:site', content: siteConfig.twitter.site },
    { name: 'twitter:creator', content: siteConfig.twitter.creator },
    { name: 'twitter:title', content: siteConfig.openGraph.title },
    { name: 'twitter:description', content: siteConfig.openGraph.description },
    { name: 'twitter:image', content: siteConfig.openGraph.image },
  ];
}

export function Layout({ children }: { children: React.ReactNode }) {
  const data = useLoaderData<typeof loader>();
  const favicon = data?.siteConfig?.meta?.favicon || '/favicon.ico';

  return (
    <html lang='fr' suppressHydrationWarning>
      <head>
        <meta charSet='utf-8' />
        <meta name='viewport' content='width=device-width, initial-scale=1' />
        <link rel='icon' href={favicon} />
        <Meta />
        <Links />
      </head>
      <body suppressHydrationWarning>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function Root() {
  const { language, user } = useLoaderData<typeof loader>();
  const login = useAuthStore((state) => state.login);

  // Initialiser i18n côté client avec la langue du serveur
  initI18n(language);

  // Synchroniser l'état d'authentification avec le serveur
  useEffect(() => {
    if (user) {
      login(user);
    }
  }, [user, login]);

  return (
    <QueryClientProvider client={queryClient}>
      <Outlet />
    </QueryClientProvider>
  );
}
