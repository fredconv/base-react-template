import { useTranslation } from 'react-i18next';

export default function Footer() {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  return (
    <footer className='bg-gray-100 dark:bg-gray-800 mt-auto'>
      <div className='container mx-auto px-4 py-8'>
        <div className='text-center text-gray-600 dark:text-gray-400'>
          <p>&copy; {currentYear} Base React Template. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
