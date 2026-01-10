import type { User } from '~/store/authStore';
import usersData from '~/data/users.json';

interface LoginCredentials {
  username: string;
  password: string;
}

interface AuthResponse {
  success: boolean;
  user?: User;
  error?: string;
}

/**
 * Extrait l'ID utilisateur depuis le cookie de la requête
 */
export function getUserIdFromRequest(request: Request): string | null {
  const cookieHeader = request.headers.get('Cookie');
  if (!cookieHeader) return null;

  const userId = cookieHeader
    .split(';')
    .find((c: string) => c.trim().startsWith('userId='))
    ?.split('=')[1];

  return userId || null;
}

/**
 * Récupère l'utilisateur depuis la requête (via cookie)
 */
export function getUserFromRequest(request: Request): User | null {
  const userId = getUserIdFromRequest(request);
  if (!userId) return null;

  return getUserById(userId);
}

/**
 * Authentifie un utilisateur (simulation)
 */
export async function authenticateUser(credentials: LoginCredentials): Promise<AuthResponse> {
  const { username, password } = credentials;

  // Recherche de l'utilisateur
  const user = usersData.users.find((u) => u.username === username || u.email === username);

  if (!user) {
    return {
      success: false,
      error: "Nom d'utilisateur ou email incorrect",
    };
  }

  // Vérification du mot de passe
  if (user.password !== password) {
    return {
      success: false,
      error: 'Mot de passe incorrect',
    };
  }

  // Succès - retourner l'utilisateur sans le mot de passe
  const { password: _password, ...userWithoutPassword } = user;

  return {
    success: true,
    user: userWithoutPassword as User,
  };
}

/**
 * Récupère un utilisateur par son ID
 */
export function getUserById(id: string | number): User | null {
  const idString = String(id);
  const user = usersData.users.find((u) => u.id === idString);
  if (!user) return null;

  const { password: _password, ...userWithoutPassword } = user;
  return userWithoutPassword as User;
}

/**
 * Récupère tous les utilisateurs (admin uniquement)
 */
export function getAllUsers(): Omit<User, 'password'>[] {
  return usersData.users.map(({ password, ...user }) => user as User);
}
