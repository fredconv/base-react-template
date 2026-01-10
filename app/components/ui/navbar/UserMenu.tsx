import { Form } from 'react-router';
import type { User } from '~/store/authStore';
import { memo } from 'react';

interface UserMenuProps {
  user: User;
}

/**
 * Composant du menu utilisateur avec avatar et bouton de déconnexion
 * Mémoïsé pour éviter les re-renders inutiles
 */
export const UserMenu = memo(function UserMenu({ user }: UserMenuProps) {
  return (
    <div className='flex items-center gap-3 border-l pl-6'>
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
    </div>
  );
});

/**
 * Version mobile du menu utilisateur
 * Mémoïsée pour éviter les re-renders inutiles
 */
export const UserMenuMobile = memo(function UserMenuMobile({ user }: UserMenuProps) {
  return (
    <div className='flex flex-col gap-3 border-t pt-4 border-gray-200 dark:border-gray-700'>
      <div className='flex items-center gap-3'>
        {user.avatar && (
          <img src={user.avatar} alt={user.username} className='w-10 h-10 rounded-full' />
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
    </div>
  );
});
