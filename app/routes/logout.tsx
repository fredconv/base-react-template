import type { Route } from './+types/logout';
import { redirect } from 'react-router';

export async function action({}: Route.ActionArgs) {
  // Supprimer le cookie de session
  const headers = new Headers();
  headers.append('Set-Cookie', 'userId=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0');

  return redirect('/login', { headers });
}

export async function loader() {
  return redirect('/');
}
