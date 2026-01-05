import type { RouteConfig } from '@react-router/dev/routes';
import { index, layout, route } from '@react-router/dev/routes';

export default [
  layout('routes/_public.tsx', [
    index('routes/_public._index.tsx'),
    route('articles', 'routes/_public.articles._index.tsx'),
    route('articles/:slug', 'routes/_public.articles.$slug.tsx'),
    route('contact', 'routes/_public.contact.tsx'),
    route('about', 'routes/_public.about.tsx'),
  ]),
  layout('routes/_auth.tsx', [route('login', 'routes/_auth.login.tsx')]),
  route('dashboard', 'routes/dashboard._index.tsx'),
  route('dashboard/admin/labels', 'routes/dashboard.admin.labels_.tsx'),
  route('dashboard/admin/articles', 'routes/dashboard.admin.articles_.tsx'),
  route('dashboard/admin/articles/edit/:slug', 'routes/dashboard.admin.articles.edit.$slug.tsx'),
  route('dashboard/admin/config', 'routes/dashboard.admin.config_.tsx'),
  route('logout', 'routes/logout.tsx'),
] satisfies RouteConfig;
