import { DashboardMenu } from './DashboardMenu';
import { LanguageSelector } from './LanguageSelector';
import { Link } from 'react-router';
import type { User } from '~/store/authStore';
import { UserMenu } from './UserMenu';
import { useTranslation } from 'react-i18next';

interface NavbarDesktopProps {
  isAuthenticated: boolean;
  user: User | null;
}

/**
 * Version desktop de la navigation
 */
export function NavbarDesktop({ isAuthenticated, user }: NavbarDesktopProps) {
  const { t } = useTranslation('text');

  return (
    <div className='hidden lg:flex items-center gap-6'>
      <ul className='flex gap-6 items-center'>
        <li>
          <Link to='/' className='hover:text-blue-600 transition-colors'>
            {t('common.home')}
          </Link>
        </li>
        <li>
          <Link to='/articles' className='hover:text-blue-600 transition-colors'>
            {t('common.articles')}
          </Link>
        </li>
        <li>
          <Link to='/contact' className='hover:text-blue-600 transition-colors'>
            {t('common.contact')}
          </Link>
        </li>
        <li>
          <Link to='/about' className='hover:text-blue-600 transition-colors'>
            {t('common.about')}
          </Link>
        </li>

        {/* Menu conditionnel selon authentification */}
        {isAuthenticated && user ? (
          <>
            {user.role === 'admin' && (
              <li>
                <DashboardMenu />
              </li>
            )}
            {user.role === 'user' && (
              <li>
                <Link to='/dashboard' className='hover:text-blue-600 transition-colors'>
                  Dashboard
                </Link>
              </li>
            )}
            <li>
              <UserMenu user={user} />
            </li>
          </>
        ) : (
          <li>
            <Link to='/login' className='hover:text-blue-600 transition-colors'>
              {t('common.login')}
            </Link>
          </li>
        )}
      </ul>
      <LanguageSelector className='border-l pl-6' />
    </div>
  );
}
