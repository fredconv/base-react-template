import type { Route } from './+types/_public.about';
import { useTranslation } from 'react-i18next';

export function meta({}: Route.MetaArgs) {
  return [
    { title: 'À propos - Base React Template' },
    { name: 'description', content: 'En savoir plus sur notre projet' },
  ];
}

export default function About() {
  const { t } = useTranslation('text');

  return (
    <div className='container mx-auto px-4 py-16'>
      <h1 className='text-4xl font-bold mb-8'>{t('about.title')}</h1>

      <div className='max-w-4xl'>
        <p className='text-xl text-gray-600 dark:text-gray-400 mb-8'>{t('about.subtitle')}</p>

        <p className='text-lg text-gray-700 dark:text-gray-300 mb-12'>{t('about.description')}</p>

        <section className='mb-12'>
          <h2 className='text-3xl font-semibold mb-6 text-gray-900 dark:text-white'>
            {t('about.tech_title')}
          </h2>
          <ul className='grid md:grid-cols-2 gap-4'>
            <li className='flex items-start'>
              <span className='text-blue-600 mr-2'>✓</span>
              <span className='text-gray-700 dark:text-gray-300'>
                {t('about.tech_list.router')}
              </span>
            </li>
            <li className='flex items-start'>
              <span className='text-blue-600 mr-2'>✓</span>
              <span className='text-gray-700 dark:text-gray-300'>{t('about.tech_list.react')}</span>
            </li>
            <li className='flex items-start'>
              <span className='text-blue-600 mr-2'>✓</span>
              <span className='text-gray-700 dark:text-gray-300'>{t('about.tech_list.vite')}</span>
            </li>
            <li className='flex items-start'>
              <span className='text-blue-600 mr-2'>✓</span>
              <span className='text-gray-700 dark:text-gray-300'>
                {t('about.tech_list.tailwind')}
              </span>
            </li>
            <li className='flex items-start'>
              <span className='text-blue-600 mr-2'>✓</span>
              <span className='text-gray-700 dark:text-gray-300'>
                {t('about.tech_list.zustand')}
              </span>
            </li>
            <li className='flex items-start'>
              <span className='text-blue-600 mr-2'>✓</span>
              <span className='text-gray-700 dark:text-gray-300'>{t('about.tech_list.query')}</span>
            </li>
            <li className='flex items-start'>
              <span className='text-blue-600 mr-2'>✓</span>
              <span className='text-gray-700 dark:text-gray-300'>{t('about.tech_list.i18n')}</span>
            </li>
            <li className='flex items-start'>
              <span className='text-blue-600 mr-2'>✓</span>
              <span className='text-gray-700 dark:text-gray-300'>
                {t('about.tech_list.motion')}
              </span>
            </li>
          </ul>
        </section>

        <section>
          <h2 className='text-3xl font-semibold mb-6 text-gray-900 dark:text-white'>
            {t('about.features_title')}
          </h2>
          <div className='grid md:grid-cols-2 gap-6'>
            <div className='p-6 bg-white dark:bg-gray-800 rounded-lg shadow-sm'>
              <h3 className='font-semibold text-lg mb-2 text-blue-600'>SEO</h3>
              <p className='text-gray-700 dark:text-gray-300'>{t('about.features.ssr')}</p>
            </div>
            <div className='p-6 bg-white dark:bg-gray-800 rounded-lg shadow-sm'>
              <h3 className='font-semibold text-lg mb-2 text-blue-600'>Performance</h3>
              <p className='text-gray-700 dark:text-gray-300'>{t('about.features.performance')}</p>
            </div>
            <div className='p-6 bg-white dark:bg-gray-800 rounded-lg shadow-sm'>
              <h3 className='font-semibold text-lg mb-2 text-blue-600'>Responsive</h3>
              <p className='text-gray-700 dark:text-gray-300'>{t('about.features.responsive')}</p>
            </div>
            <div className='p-6 bg-white dark:bg-gray-800 rounded-lg shadow-sm'>
              <h3 className='font-semibold text-lg mb-2 text-blue-600'>Accessibilité</h3>
              <p className='text-gray-700 dark:text-gray-300'>{t('about.features.a11y')}</p>
            </div>
            <div className='p-6 bg-white dark:bg-gray-800 rounded-lg shadow-sm'>
              <h3 className='font-semibold text-lg mb-2 text-blue-600'>I18N</h3>
              <p className='text-gray-700 dark:text-gray-300'>{t('about.features.i18n')}</p>
            </div>
            <div className='p-6 bg-white dark:bg-gray-800 rounded-lg shadow-sm'>
              <h3 className='font-semibold text-lg mb-2 text-blue-600'>Dark Mode</h3>
              <p className='text-gray-700 dark:text-gray-300'>{t('about.features.dark_mode')}</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
