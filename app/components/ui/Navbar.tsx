import { Form, Link } from 'react-router';

import { useAuthStore } from '~/store/authStore';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

export default function Navbar() {
  const { t, i18n } = useTranslation('text');
  const { isAuthenticated, user } = useAuthStore();
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDashboardOpen, setIsDashboardOpen] = useState(false);
  const [isMobileDashboardOpen, setIsMobileDashboardOpen] = useState(false);

  const changeLanguage = (lang: string) => {
    i18n.changeLanguage(lang);
    setIsLangOpen(false);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className='bg-white dark:bg-gray-900 shadow-md'>
      <div className='container mx-auto px-4 py-4'>
        <div className='flex items-center justify-between'>
          <Link to='/' className='text-2xl font-bold text-blue-600'>
            Logo
          </Link>

          {/* Desktop Menu */}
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
                    <li
                      className='relative'
                      onMouseEnter={() => setIsDashboardOpen(true)}
                      onMouseLeave={() => setIsDashboardOpen(false)}>
                      <Link
                        to='/dashboard'
                        className='hover:text-blue-600 transition-colors flex items-center gap-1'>
                        Dashboard
                        <svg
                          className={`w-4 h-4 transition-transform ${isDashboardOpen ? 'rotate-180' : ''}`}
                          fill='none'
                          stroke='currentColor'
                          viewBox='0 0 24 24'>
                          <path
                            strokeLinecap='round'
                            strokeLinejoin='round'
                            strokeWidth={2}
                            d='M19 9l-7 7-7-7'
                          />
                        </svg>
                      </Link>
                      {isDashboardOpen && (
                        <div className='absolute left-0 top-full pt-2 w-48 z-50'>
                          <div className='bg-white dark:bg-gray-800 rounded-md shadow-lg border border-gray-200 dark:border-gray-700'>
                            <Link
                              to='/dashboard/admin/labels'
                              className='block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-gray-700 dark:text-gray-300 rounded-t-md'>
                              📌 Gestion Labels
                            </Link>
                            <Link
                              to='/dashboard/admin/articles'
                              className='block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-gray-700 dark:text-gray-300'>
                              📝 Gestion Articles
                            </Link>
                            <Link
                              to='/dashboard/admin/config'
                              className='block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-gray-700 dark:text-gray-300 rounded-b-md'>
                              ⚙️ Configuration
                            </Link>
                          </div>
                        </div>
                      )}
                    </li>
                  )}
                  {user.role === 'user' && (
                    <li>
                      <Link to='/dashboard' className='hover:text-blue-600 transition-colors'>
                        Dashboard
                      </Link>
                    </li>
                  )}
                  <li className='flex items-center gap-3 border-l pl-6'>
                    {user.avatar && (
                      <img src={user.avatar} alt={user.username} className='w-8 h-8 rounded-full' />
                    )}
                    <div className='flex flex-col'>
                      <span className='text-sm font-medium'>
                        {user.firstName} {user.lastName}
                      </span>
                      <span
                        className={`text-xs px-2 py-0.5 rounded-full ${
                          user.role === 'admin'
                            ? 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300'
                            : 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300'
                        }`}>
                        {user.role === 'admin' ? '👑 Admin' : '👤 User'}
                      </span>
                    </div>
                    <Form method='post' action='/logout'>
                      <button
                        type='submit'
                        className='px-3 py-1 text-sm bg-red-600 text-white rounded hover:bg-red-700 transition-colors'>
                        Déconnexion
                      </button>
                    </Form>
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
            <div className='relative border-l pl-6'>
              <button
                onClick={() => setIsLangOpen(!isLangOpen)}
                className='flex items-center gap-2 px-3 py-1 rounded bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 transition-colors'
                aria-label='Sélectionner la langue'>
                <span className='font-medium'>{i18n.language.toUpperCase()}</span>
                <svg
                  className={`w-4 h-4 transition-transform ${isLangOpen ? 'rotate-180' : ''}`}
                  fill='none'
                  stroke='currentColor'
                  viewBox='0 0 24 24'>
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth={2}
                    d='M19 9l-7 7-7-7'
                  />
                </svg>
              </button>
              {isLangOpen && (
                <div className='absolute right-0 mt-2 w-32 bg-white dark:bg-gray-800 rounded-md shadow-lg border border-gray-200 dark:border-gray-700 z-50'>
                  <button
                    onClick={() => changeLanguage('fr')}
                    className={`w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors ${
                      i18n.language === 'fr'
                        ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400'
                        : 'text-gray-700 dark:text-gray-300'
                    }`}>
                    🇫🇷 Français
                  </button>
                  <button
                    onClick={() => changeLanguage('en')}
                    className={`w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors ${
                      i18n.language === 'en'
                        ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400'
                        : 'text-gray-700 dark:text-gray-300'
                    }`}>
                    🇬🇧 English
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className='flex items-center gap-4 lg:hidden'>
            <div className='relative'>
              <button
                onClick={() => setIsLangOpen(!isLangOpen)}
                className='flex items-center gap-2 px-3 py-1 rounded bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 transition-colors'
                aria-label='Sélectionner la langue'>
                <span className='font-medium'>{i18n.language.toUpperCase()}</span>
                <svg
                  className={`w-4 h-4 transition-transform ${isLangOpen ? 'rotate-180' : ''}`}
                  fill='none'
                  stroke='currentColor'
                  viewBox='0 0 24 24'>
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth={2}
                    d='M19 9l-7 7-7-7'
                  />
                </svg>
              </button>
              {isLangOpen && (
                <div className='absolute right-0 mt-2 w-32 bg-white dark:bg-gray-800 rounded-md shadow-lg border border-gray-200 dark:border-gray-700 z-50'>
                  <button
                    onClick={() => changeLanguage('fr')}
                    className={`w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors ${
                      i18n.language === 'fr'
                        ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400'
                        : 'text-gray-700 dark:text-gray-300'
                    }`}>
                    🇫🇷 Français
                  </button>
                  <button
                    onClick={() => changeLanguage('en')}
                    className={`w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors ${
                      i18n.language === 'en'
                        ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400'
                        : 'text-gray-700 dark:text-gray-300'
                    }`}>
                    🇬🇧 English
                  </button>
                </div>
              )}
            </div>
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
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className='lg:hidden mt-4 pb-4 border-t border-gray-200 dark:border-gray-700 pt-4'>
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
                      <button
                        onClick={() => setIsMobileDashboardOpen(!isMobileDashboardOpen)}
                        className='w-full text-left hover:text-blue-600 transition-colors flex items-center justify-between'>
                        <span>Dashboard</span>
                        <svg
                          className={`w-4 h-4 transition-transform ${isMobileDashboardOpen ? 'rotate-180' : ''}`}
                          fill='none'
                          stroke='currentColor'
                          viewBox='0 0 24 24'>
                          <path
                            strokeLinecap='round'
                            strokeLinejoin='round'
                            strokeWidth={2}
                            d='M19 9l-7 7-7-7'
                          />
                        </svg>
                      </button>
                      {isMobileDashboardOpen && (
                        <ul className='ml-4 mt-2 space-y-2 border-l-2 border-blue-600 pl-3'>
                          <li>
                            <Link
                              to='/dashboard'
                              className='block text-sm hover:text-blue-600 transition-colors'
                              onClick={closeMobileMenu}>
                              📊 Vue d'ensemble
                            </Link>
                          </li>
                          <li>
                            <Link
                              to='/dashboard/admin/labels'
                              className='block text-sm hover:text-blue-600 transition-colors'
                              onClick={closeMobileMenu}>
                              📌 Gestion Labels
                            </Link>
                          </li>
                          <li>
                            <Link
                              to='/dashboard/admin/articles'
                              className='block text-sm hover:text-blue-600 transition-colors'
                              onClick={closeMobileMenu}>
                              📝 Gestion Articles
                            </Link>
                          </li>
                          <li>
                            <Link
                              to='/dashboard/admin/config'
                              className='block text-sm hover:text-blue-600 transition-colors'
                              onClick={closeMobileMenu}>
                              ⚙️ Configuration
                            </Link>
                          </li>
                        </ul>
                      )}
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
                  <li className='flex flex-col gap-3 border-t pt-4 border-gray-200 dark:border-gray-700'>
                    <div className='flex items-center gap-3'>
                      {user.avatar && (
                        <img
                          src={user.avatar}
                          alt={user.username}
                          className='w-10 h-10 rounded-full'
                        />
                      )}
                      <div className='flex flex-col'>
                        <span className='text-sm font-medium'>
                          {user.firstName} {user.lastName}
                        </span>
                        <span
                          className={`text-xs px-2 py-0.5 rounded-full w-fit ${
                            user.role === 'admin'
                              ? 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300'
                              : 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300'
                          }`}>
                          {user.role === 'admin' ? '👑 Admin' : '👤 User'}
                        </span>
                      </div>
                    </div>
                    <Form method='post' action='/logout'>
                      <button
                        type='submit'
                        className='w-full px-4 py-2 text-sm bg-red-600 text-white rounded hover:bg-red-700 transition-colors'>
                        Déconnexion
                      </button>
                    </Form>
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
        )}
      </div>
    </nav>
  );
}
