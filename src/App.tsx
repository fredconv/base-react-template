import styled from 'styled-components';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Title, Text } from '@/components/ui';
import { Counter } from '@/components/Counter';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import { Container } from '@/styles/GlobalStyle';

const AppContainer = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 1rem;
`;

const Header = styled.header`
  text-align: center;
  margin-bottom: 2rem;
`;

const Logo = styled(motion.div)`
  font-size: 4rem;
  margin-bottom: 1rem;

  @container main-container (min-width: 500px) {
    font-size: 6rem;
  }
`;

function App() {
  const { t } = useTranslation();

  return (
    <AppContainer>
      <Container>
        <Header>
          <Logo
            initial={{ scale: 0 }}
            animate={{ scale: 1, rotate: 360 }}
            transition={{ duration: 0.8, type: 'spring' }}
          >
            ⚛️
          </Logo>
          <Title>{t('app.title')}</Title>
          <Text>{t('app.description')}</Text>
        </Header>

        <LanguageSwitcher />
        <Counter />

        <Text style={{ marginTop: '2rem', textAlign: 'center' }}>
          {t('welcome.subtitle')}
        </Text>
      </Container>
    </AppContainer>
  );
}

export default App;

