import type { Route } from './+types/_public._index';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

export function meta({}: Route.MetaArgs) {
  return [
    { title: 'Accueil - Base React Template' },
    { name: 'description', content: 'Template React moderne avec React Router v7' },
  ];
}

export default function Index() {
  const { t } = useTranslation('text');

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className='container mx-auto px-4 py-16'>
      <section className='text-center mb-16'>
        <h1 className='text-5xl font-bold mb-4 text-gray-900 dark:text-white'>
          {t('home.hero_title')}
        </h1>
        <p className='text-xl text-gray-600 dark:text-gray-300'>{t('home.hero_subtitle')}</p>
      </section>

      <section className='grid md:grid-cols-3 gap-8 max-w-6xl mx-auto'>
        <div className='p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md'>
          <h3 className='text-2xl font-semibold mb-3'>⚡ Performance</h3>
          <p className='text-gray-600 dark:text-gray-300'>
            SSR/SSG natif avec React Router v7 et Vite
          </p>
        </div>
        <div className='p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md'>
          <h3 className='text-2xl font-semibold mb-3'>🎨 Modern Design</h3>
          <p className='text-gray-600 dark:text-gray-300'>Tailwind CSS v4 avec Container Queries</p>
        </div>
        <div className='p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md'>
          <h3 className='text-2xl font-semibold mb-3'>🌐 I18N Ready</h3>
          <p className='text-gray-600 dark:text-gray-300'>Support multilingue avec i18next</p>
        </div>
      </section>
    </motion.div>
  );
}
