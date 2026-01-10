import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
  onError?: (error: Error, errorInfo: ErrorInfo) => void;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

/**
 * ErrorBoundary générique pour capturer les erreurs React
 *
 * @example
 * ```tsx
 * <ErrorBoundary>
 *   <MyComponent />
 * </ErrorBoundary>
 * ```
 *
 * @example Avec fallback personnalisé
 * ```tsx
 * <ErrorBoundary fallback={<div>Une erreur est survenue</div>}>
 *   <MyComponent />
 * </ErrorBoundary>
 * ```
 */
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
    };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    // Mise à jour de l'état pour afficher l'UI de fallback au prochain rendu
    return {
      hasError: true,
      error,
    };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    // Log l'erreur pour monitoring (Sentry, LogRocket, etc.)
    console.error('ErrorBoundary caught an error:', error, errorInfo);

    // Callback personnalisé si fourni
    if (this.props.onError) {
      this.props.onError(error, errorInfo);
    }
  }

  render(): ReactNode {
    if (this.state.hasError) {
      // Fallback personnalisé ou UI par défaut
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div className='min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 px-4'>
          <div className='max-w-md w-full bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8'>
            <div className='flex items-center justify-center w-12 h-12 mx-auto bg-red-100 dark:bg-red-900/30 rounded-full mb-4'>
              <svg
                className='w-6 h-6 text-red-600 dark:text-red-400'
                fill='none'
                stroke='currentColor'
                viewBox='0 0 24 24'>
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth={2}
                  d='M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z'
                />
              </svg>
            </div>

            <h2 className='text-2xl font-bold text-center text-gray-900 dark:text-white mb-2'>
              Oups ! Une erreur est survenue
            </h2>

            <p className='text-center text-gray-600 dark:text-gray-400 mb-6'>
              Nous sommes désolés, quelque chose s'est mal passé. Veuillez recharger la page ou
              réessayer plus tard.
            </p>

            {typeof window !== 'undefined' &&
              window.location.hostname === 'localhost' &&
              this.state.error && (
                <div className='bg-gray-100 dark:bg-gray-900 rounded p-4 mb-4 overflow-auto'>
                  <p className='text-xs font-mono text-red-600 dark:text-red-400'>
                    {this.state.error.toString()}
                  </p>
                </div>
              )}

            <div className='flex gap-3 justify-center'>
              <button
                onClick={() => window.location.reload()}
                className='px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors'>
                Recharger la page
              </button>
              <button
                onClick={() => (window.location.href = '/')}
                className='px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors'>
                Retour à l'accueil
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
