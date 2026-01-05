import { getUserById } from './auth.server';
import { redirect } from 'react-router';

/**
 * Vérifie qu'un utilisateur est authentifié et possède le rôle admin
 * @throws Redirect vers /login si non authentifié
 * @throws Response 403 si non admin
 * @returns L'utilisateur admin
 */
export async function requireAdmin(request: Request) {
  const cookie = request.headers.get('Cookie');
  const userId = cookie?.match(/userId=(\d+)/)?.[1];

  if (!userId) {
    throw redirect('/login');
  }

  const user = getUserById(parseInt(userId));

  if (!user || user.role !== 'admin') {
    throw new Response('Accès non autorisé', { status: 403 });
  }

  return user;
}
