import { Form, redirect, useActionData } from 'react-router';

import type { Route } from './+types/_auth.login';
import { authenticateUser } from '~/lib/auth.server';
import { useTranslation } from 'react-i18next';
import { z } from 'zod';

const LoginSchema = z.object({
  username: z.string().min(1, "Nom d'utilisateur requis"),
  password: z.string().min(6, 'Le mot de passe doit contenir au moins 6 caractères'),
});

export async function action({ request }: Route.ActionArgs) {
  const formData = await request.formData();

  const result = LoginSchema.safeParse({
    username: formData.get('username'),
    password: formData.get('password'),
  });

  if (!result.success) {
    return {
      errors: result.error.flatten().fieldErrors,
      authError: null,
    };
  }

  // Authentification
  const authResponse = await authenticateUser(result.data);

  if (!authResponse.success) {
    return {
      errors: {},
      authError: authResponse.error,
    };
  }

  // Stocker l'utilisateur en session (simplifié pour l'exemple)
  // Dans une vraie app, on utiliserait des cookies sécurisés
  const headers = new Headers();
  headers.append('Set-Cookie', `userId=${authResponse.user!.id}; Path=/; HttpOnly; SameSite=Lax`);

  // Redirection vers le dashboard après login
  return redirect('/dashboard', { headers });
}

export function meta({}: Route.MetaArgs) {
  return [{ title: 'Connexion - Base React Template' }];
}

export default function Login() {
  const { t } = useTranslation();
  const actionData = useActionData<typeof action>();

  return (
    <div className='bg-white dark:bg-gray-800 p-8 rounded-lg shadow-md max-w-md mx-auto'>
      <h1 className='text-3xl font-bold mb-6 text-center'>{t('common.login')}</h1>

      {/* Erreur d'authentification globale */}
      {actionData?.authError && (
        <div className='mb-4 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg text-red-700 dark:text-red-400 text-sm'>
          {actionData.authError}
        </div>
      )}

      {/* Aide pour les utilisateurs de test */}
      <div className='mb-6 p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg'>
        <p className='text-sm font-medium text-blue-900 dark:text-blue-300 mb-2'>
          Utilisateurs de test :
        </p>
        <ul className='text-xs text-blue-700 dark:text-blue-400 space-y-1'>
          <li>
            👤 Admin :{' '}
            <code className='bg-blue-100 dark:bg-blue-900/40 px-1 rounded'>fredconv</code> /{' '}
            <code className='bg-blue-100 dark:bg-blue-900/40 px-1 rounded'>admin123</code>
          </li>
          <li>
            👤 User : <code className='bg-blue-100 dark:bg-blue-900/40 px-1 rounded'>client</code> /{' '}
            <code className='bg-blue-100 dark:bg-blue-900/40 px-1 rounded'>client123</code>
          </li>
        </ul>
      </div>

      <Form method='post' className='space-y-4'>
        <div>
          <label htmlFor='username' className='block text-sm font-medium mb-2'>
            Nom d'utilisateur ou Email
          </label>
          <input
            type='text'
            id='username'
            name='username'
            required
            className='w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent'
          />
          {actionData?.errors?.username && (
            <p className='mt-1 text-sm text-red-600 dark:text-red-400'>
              {actionData.errors.username}
            </p>
          )}
        </div>

        <div>
          <label htmlFor='password' className='block text-sm font-medium mb-2'>
            Mot de passe
          </label>
          <input
            type='password'
            id='password'
            name='password'
            required
            className='w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent'
          />
          {actionData?.errors?.password && (
            <p className='mt-1 text-sm text-red-600 dark:text-red-400'>
              {actionData.errors.password}
            </p>
          )}
        </div>

        <button
          type='submit'
          className='w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium'>
          Se connecter
        </button>
      </Form>
    </div>
  );
}
