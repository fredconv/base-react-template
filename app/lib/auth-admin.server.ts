import { getUserFromRequest } from './auth.server';
import { redirect } from 'react-router';

/**
 * Vérifie qu'un utilisateur est authentifié et possède le rôle admin
 * @throws Redirect vers /login si non authentifié
 * @throws Response 403 si non admin
 * @returns L'utilisateur admin
 */
export async function requireAdmin(request: Request) {
  const user = getUserFromRequest(request);

  if (!user) {
    throw redirect('/login');
  }

  if (user.role !== 'admin') {
    throw new Response('Accès non autorisé', { status: 403 });
  }

  return user;
}
