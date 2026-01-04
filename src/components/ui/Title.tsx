import styled from 'styled-components';

const TitleElement = styled.h1`
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 1rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;

  @container main-container (min-width: 500px) {
    font-size: 3rem;
  }
`;

interface TitleProps {
  children: React.ReactNode;
}

// Logicless component - only presentation
export const Title = ({ children }: TitleProps) => {
  return <TitleElement>{children}</TitleElement>;
};
