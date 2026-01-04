import styled from 'styled-components';
import { useTranslation } from 'react-i18next';
import { useLanguageStore } from '@/store/languageStore';
import { Button } from '@/components/ui';

const LanguageContainer = styled.div`
  display: flex;
  gap: 0.5rem;
  justify-content: center;
  margin-bottom: 1rem;
`;

// Logicless component - uses store and i18n
export const LanguageSwitcher = () => {
  const { i18n } = useTranslation();
  const { currentLanguage, setLanguage } = useLanguageStore();

  const handleLanguageChange = (lang: 'en' | 'fr') => {
    setLanguage(lang);
    i18n.changeLanguage(lang);
  };

  return (
    <LanguageContainer>
      <Button 
        onClick={() => handleLanguageChange('en')}
        disabled={currentLanguage === 'en'}
      >
        EN
      </Button>
      <Button 
        onClick={() => handleLanguageChange('fr')}
        disabled={currentLanguage === 'fr'}
      >
        FR
      </Button>
    </LanguageContainer>
  );
};
