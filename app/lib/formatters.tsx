/**
 * Formate une date en français
 * @param dateString - Date ISO string ou Date
 * @param format - Format de date ('short' | 'long' | 'full')
 * @returns Date formatée
 */
export function formatDate(
  dateString: string | Date,
  format: 'short' | 'long' | 'full' = 'short'
): string {
  const date = typeof dateString === 'string' ? new Date(dateString) : dateString;

  const formats = {
    short: {
      day: '2-digit' as const,
      month: 'short' as const,
      year: 'numeric' as const,
    },
    long: {
      day: 'numeric' as const,
      month: 'long' as const,
      year: 'numeric' as const,
    },
    full: {
      weekday: 'long' as const,
      day: 'numeric' as const,
      month: 'long' as const,
      year: 'numeric' as const,
    },
  };

  return date.toLocaleDateString('fr-FR', formats[format]);
}

/**
 * Génère un badge de statut pour les articles
 * @param status - Statut de l'article ('published' | 'draft' | autre)
 * @returns Élément JSX du badge
 */
export function getStatusBadge(status: string) {
  switch (status) {
    case 'published':
      return (
        <span className='inline-flex items-center px-2 py-1 text-xs font-medium rounded-full bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'>
          Publié
        </span>
      );
    case 'draft':
      return (
        <span className='inline-flex items-center px-2 py-1 text-xs font-medium rounded-full bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400'>
          Brouillon
        </span>
      );
    default:
      return (
        <span className='inline-flex items-center px-2 py-1 text-xs font-medium rounded-full bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300'>
          {status}
        </span>
      );
  }
}
