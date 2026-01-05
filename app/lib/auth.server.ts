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
  const { password: _, ...userWithoutPassword } = user;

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

  const { password: _, ...userWithoutPassword } = user;
  return userWithoutPassword as User;
}

/**
 * Récupère tous les utilisateurs (admin uniquement)
 */
export function getAllUsers(): Omit<User, 'password'>[] {
  return usersData.users.map(({ password, ...user }) => user as User);
}
