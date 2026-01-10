/**
 * Constantes de l'application
 * Centralise toutes les valeurs magiques pour faciliter la maintenance
 */

/**
 * Configuration du cache et timing
 */
export const CACHE_TIME = {
  /** Durée de validité du cache articles (5 minutes) */
  ARTICLES_STALE: 5 * 60 * 1000,
  /** Durée de rétention du cache articles (10 minutes) */
  ARTICLES_GC: 10 * 60 * 1000,
  /** Délai de debounce pour la recherche (300ms) */
  SEARCH_DEBOUNCE: 300,
} as const;

/**
 * Configuration de la pagination
 */
export const PAGINATION = {
  /** Nombre d'articles par page par défaut */
  DEFAULT_ARTICLES_PER_PAGE: 6,
  /** Nombre minimum d'articles par page */
  MIN_ARTICLES_PER_PAGE: 1,
  /** Nombre maximum d'articles par page */
  MAX_ARTICLES_PER_PAGE: 50,
} as const;

/**
 * Clés localStorage
 */
export const STORAGE_KEYS = {
  /** Clé pour l'état d'authentification */
  AUTH: 'auth-storage',
  /** Clé pour le thème UI */
  UI: 'ui-storage',
} as const;

/**
 * Routes de l'application
 */
export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  LOGOUT: '/logout',
  ARTICLES: '/articles',
  DASHBOARD: '/dashboard',
  ADMIN: {
    ARTICLES: '/dashboard/admin/articles',
    LABELS: '/dashboard/admin/labels',
    CONFIG: '/dashboard/admin/config',
  },
} as const;

/**
 * Messages d'erreur
 */
export const ERROR_MESSAGES = {
  AUTH: {
    INVALID_CREDENTIALS: "Nom d'utilisateur ou mot de passe incorrect",
    UNAUTHORIZED: 'Accès non autorisé',
    SESSION_EXPIRED: 'Votre session a expiré',
  },
  ARTICLES: {
    NOT_FOUND: 'Article non trouvé',
    LOAD_ERROR: 'Erreur lors du chargement des articles',
    UPDATE_ERROR: 'Erreur lors de la mise à jour',
    DELETE_ERROR: 'Erreur lors de la suppression',
  },
  NETWORK: {
    GENERIC: 'Une erreur réseau est survenue',
    TIMEOUT: 'La requête a expiré',
  },
} as const;

/**
 * Rôles utilisateur
 */
export const USER_ROLES = {
  ADMIN: 'admin',
  USER: 'user',
} as const;

/**
 * Statuts des articles
 */
export const ARTICLE_STATUS = {
  PUBLISHED: 'published',
  DRAFT: 'draft',
} as const;
