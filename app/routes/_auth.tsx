import Footer from '~/components/ui/Footer';
import Navbar from '~/components/ui/Navbar';
import { Outlet } from 'react-router';

export default function AuthLayout() {
  return (
    <div className='min-h-screen flex flex-col'>
      <Navbar />
      <main className='flex-1 flex items-center justify-center bg-gray-50 dark:bg-gray-900'>
        <div className='max-w-md w-full'>
          <Outlet />
        </div>
      </main>
      <Footer />
    </div>
  );
}
