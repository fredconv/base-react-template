import styled from 'styled-components';
import { useTranslation } from 'react-i18next';
import { Button, Card, Text } from '@/components/ui';
import { useCounter } from '@/hooks/useCounter';

const CounterContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  align-items: center;
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
  justify-content: center;
`;

const CountDisplay = styled.div`
  font-size: 3rem;
  font-weight: 700;
  color: #667eea;
  margin: 1rem 0;

  @container main-container (min-width: 500px) {
    font-size: 4rem;
  }
`;

// Logicless component - all logic comes from useCounter hook
export const Counter = () => {
  const { t } = useTranslation();
  const { count, increment, decrement, reset } = useCounter();

  return (
    <Card>
      <CounterContainer>
        <Text>{t('counter.label', { count })}</Text>
        <CountDisplay>{count}</CountDisplay>
        <ButtonGroup>
          <Button onClick={decrement}>-</Button>
          <Button onClick={increment}>+</Button>
          <Button onClick={reset}>Reset</Button>
        </ButtonGroup>
      </CounterContainer>
    </Card>
  );
};
