import { memo, useState } from 'react';

import { Link } from 'react-router';

/**
 * Menu déroulant du Dashboard pour les admins (version desktop)
 * Mémoïsé pour éviter les re-renders inutiles
 */
export const DashboardMenu = memo(function DashboardMenu() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      className='relative'
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}>
      <Link
        to='/dashboard'
        className='hover:text-blue-600 transition-colors flex items-center gap-1'>
        Dashboard
        <svg
          className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
          fill='none'
          stroke='currentColor'
          viewBox='0 0 24 24'>
          <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M19 9l-7 7-7-7' />
        </svg>
      </Link>
      {isOpen && (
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
    </div>
  );
});

interface DashboardMenuMobileProps {
  onLinkClick: () => void;
}

/**
 * Menu déroulant du Dashboard pour les admins (version mobile)
 * Mémoïsé pour éviter les re-renders inutiles
 */
export const DashboardMenuMobile = memo(function DashboardMenuMobile({
  onLinkClick,
}: DashboardMenuMobileProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className='w-full text-left hover:text-blue-600 transition-colors flex items-center justify-between'>
        <span>Dashboard</span>
        <svg
          className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
          fill='none'
          stroke='currentColor'
          viewBox='0 0 24 24'>
          <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M19 9l-7 7-7-7' />
        </svg>
      </button>
      {isOpen && (
        <ul className='ml-4 mt-2 space-y-2 border-l-2 border-blue-600 pl-3'>
          <li>
            <Link
              to='/dashboard'
              className='block text-sm hover:text-blue-600 transition-colors'
              onClick={onLinkClick}>
              📊 Vue d'ensemble
            </Link>
          </li>
          <li>
            <Link
              to='/dashboard/admin/labels'
              className='block text-sm hover:text-blue-600 transition-colors'
              onClick={onLinkClick}>
              📌 Gestion Labels
            </Link>
          </li>
          <li>
            <Link
              to='/dashboard/admin/articles'
              className='block text-sm hover:text-blue-600 transition-colors'
              onClick={onLinkClick}>
              📝 Gestion Articles
            </Link>
          </li>
          <li>
            <Link
              to='/dashboard/admin/config'
              className='block text-sm hover:text-blue-600 transition-colors'
              onClick={onLinkClick}>
              ⚙️ Configuration
            </Link>
          </li>
        </ul>
      )}
    </>
  );
});
