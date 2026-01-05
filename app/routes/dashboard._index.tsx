import { Link } from 'react-router';
import Navbar from '~/components/ui/Navbar';
import type { Route } from './+types/dashboard._index';
import { useAuthStore } from '~/store/authStore';
import { useTranslation } from 'react-i18next';

export async function clientLoader() {
  // En mode clientLoader, cette page ne fait pas de SSR
  // Les données sont chargées côté client uniquement
  return {
    data: 'Dashboard data',
  };
}

export function meta({}: Route.MetaArgs) {
  return [{ title: 'Dashboard - Base React Template' }];
}

export default function Dashboard() {
  const { t } = useTranslation();
  const { user } = useAuthStore();

  const adminModules = [
    {
      title: 'Gestion des Labels',
      description: 'Gérer la liste des labels disponibles pour les articles',
      icon: (
        <svg className='w-8 h-8' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            strokeWidth={2}
            d='M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z'
          />
        </svg>
      ),
      link: '/dashboard/admin/labels',
      color: 'blue',
    },
    {
      title: 'Gestion des Articles',
      description: 'Créer, modifier et supprimer des articles',
      icon: (
        <svg className='w-8 h-8' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            strokeWidth={2}
            d='M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z'
          />
        </svg>
      ),
      link: '/dashboard/admin/articles',
      color: 'green',
    },
    {
      title: 'Configuration',
      description: 'Paramètres généraux du blog et SEO',
      icon: (
        <svg className='w-8 h-8' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            strokeWidth={2}
            d='M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z'
          />
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            strokeWidth={2}
            d='M15 12a3 3 0 11-6 0 3 3 0 016 0z'
          />
        </svg>
      ),
      link: '/dashboard/admin/config',
      color: 'purple',
    },
  ];

  const colorClasses = {
    blue: 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 hover:bg-blue-200 dark:hover:bg-blue-900/50',
    green:
      'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 hover:bg-green-200 dark:hover:bg-green-900/50',
    purple:
      'bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 hover:bg-purple-200 dark:hover:bg-purple-900/50',
  };

  return (
    <div className='min-h-screen bg-gray-50 dark:bg-gray-900'>
      <Navbar />
      <header className='bg-white dark:bg-gray-800 shadow'>
        <div className='container mx-auto px-4 py-6'>
          <h1 className='text-3xl font-bold text-gray-900 dark:text-white'>
            {t('common.dashboard')}
          </h1>
          <p className='text-gray-600 dark:text-gray-400 mt-2'>
            Bienvenue {user?.firstName} {user?.lastName}
          </p>
        </div>
      </header>

      <main className='container mx-auto px-4 py-8'>
        {user?.role === 'admin' && (
          <div>
            <h2 className='text-2xl font-semibold mb-6 text-gray-900 dark:text-white'>
              Administration
            </h2>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
              {adminModules.map((module) => (
                <Link
                  key={module.link}
                  to={module.link}
                  className={`block p-6 rounded-lg shadow-md transition-all hover:shadow-lg ${
                    colorClasses[module.color as keyof typeof colorClasses]
                  }`}>
                  <div className='flex items-start gap-4'>
                    <div className='flex-shrink-0'>{module.icon}</div>
                    <div className='flex-1'>
                      <h3 className='text-lg font-semibold mb-2'>{module.title}</h3>
                      <p className='text-sm opacity-90'>{module.description}</p>
                    </div>
                    <svg
                      className='w-5 h-5 flex-shrink-0 mt-1'
                      fill='none'
                      stroke='currentColor'
                      viewBox='0 0 24 24'>
                      <path
                        strokeLinecap='round'
                        strokeLinejoin='round'
                        strokeWidth={2}
                        d='M9 5l7 7-7 7'
                      />
                    </svg>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {user?.role === 'user' && (
          <div className='bg-white dark:bg-gray-800 rounded-lg shadow-md p-6'>
            <h2 className='text-2xl font-semibold mb-4 text-gray-900 dark:text-white'>
              {t('common.welcome')}
            </h2>
            <p className='text-gray-600 dark:text-gray-300'>
              Espace utilisateur. Consultez les articles et gérez votre profil.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
