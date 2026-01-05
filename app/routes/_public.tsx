import Footer from '~/components/ui/Footer';
import Navbar from '~/components/ui/Navbar';
import { Outlet } from 'react-router';

export default function PublicLayout() {
  return (
    <div className='min-h-screen flex flex-col'>
      <Navbar />
      <main className='flex-1'>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
