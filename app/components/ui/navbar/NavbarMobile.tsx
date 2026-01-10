import { DashboardMenuMobile } from './DashboardMenu';
import { LanguageSelector } from './LanguageSelector';
import { Link } from 'react-router';
import type { User } from '~/store/authStore';
import { UserMenuMobile } from './UserMenu';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

interface NavbarMobileProps {
  isAuthenticated: boolean;
  user: User | null;
}

/**
 * Version mobile de la navigation avec menu hamburger
 */
export function NavbarMobile({ isAuthenticated, user }: NavbarMobileProps) {
  const { t } = useTranslation('text');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <div className='flex items-center gap-4 lg:hidden'>
      <LanguageSelector />
      <button
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        className='text-gray-700 dark:text-gray-300 hover:text-blue-600 focus:outline-none'
        aria-label='Toggle menu'>
        <svg className='w-6 h-6' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
          {isMobileMenuOpen ? (
            <path
              strokeLinecap='round'
              strokeLinejoin='round'
              strokeWidth={2}
              d='M6 18L18 6M6 6l12 12'
            />
          ) : (
            <path
              strokeLinecap='round'
              strokeLinejoin='round'
              strokeWidth={2}
              d='M4 6h16M4 12h16M4 18h16'
            />
          )}
        </svg>
      </button>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className='absolute top-full left-0 right-0 mt-0 bg-white dark:bg-gray-900 shadow-lg border-t border-gray-200 dark:border-gray-700 z-50'>
          <div className='container mx-auto px-4 py-4'>
            <ul className='flex flex-col gap-4'>
              <li>
                <Link
                  to='/'
                  className='block hover:text-blue-600 transition-colors'
                  onClick={closeMobileMenu}>
                  {t('common.home')}
                </Link>
              </li>
              <li>
                <Link
                  to='/articles'
                  className='block hover:text-blue-600 transition-colors'
                  onClick={closeMobileMenu}>
                  {t('common.articles')}
                </Link>
              </li>
              <li>
                <Link
                  to='/contact'
                  className='block hover:text-blue-600 transition-colors'
                  onClick={closeMobileMenu}>
                  {t('common.contact')}
                </Link>
              </li>
              <li>
                <Link
                  to='/about'
                  className='block hover:text-blue-600 transition-colors'
                  onClick={closeMobileMenu}>
                  {t('common.about')}
                </Link>
              </li>

              {isAuthenticated && user ? (
                <>
                  {user.role === 'admin' ? (
                    <li>
                      <DashboardMenuMobile onLinkClick={closeMobileMenu} />
                    </li>
                  ) : (
                    <li>
                      <Link
                        to='/dashboard'
                        className='block hover:text-blue-600 transition-colors'
                        onClick={closeMobileMenu}>
                        Dashboard
                      </Link>
                    </li>
                  )}
                  <li>
                    <UserMenuMobile user={user} />
                  </li>
                </>
              ) : (
                <li>
                  <Link
                    to='/login'
                    className='block hover:text-blue-600 transition-colors'
                    onClick={closeMobileMenu}>
                    {t('common.login')}
                  </Link>
                </li>
              )}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
