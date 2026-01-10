import { Link } from 'react-router';
import { NavbarDesktop } from './navbar/NavbarDesktop';
import { NavbarMobile } from './navbar/NavbarMobile';
import { useAuthStore } from '~/store/authStore';

/**
 * Composant Navbar principal - Simplifié avec sous-composants
 */
export default function Navbar() {
  const { isAuthenticated, user } = useAuthStore();

  return (
    <nav className='bg-white dark:bg-gray-900 shadow-md relative z-50'>
      <div className='container mx-auto px-4 py-4'>
        <div className='flex items-center justify-between'>
          <Link to='/' className='text-2xl font-bold text-blue-600'>
            Logo
          </Link>

          {/* Desktop Navigation */}
          <NavbarDesktop isAuthenticated={isAuthenticated} user={user} />

          {/* Mobile Navigation */}
          <NavbarMobile isAuthenticated={isAuthenticated} user={user} />
        </div>
      </div>
    </nav>
  );
}
