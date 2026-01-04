import styled from 'styled-components';

const TextElement = styled.p`
  font-size: 1rem;
  color: rgba(255, 255, 255, 0.8);
  margin-bottom: 1rem;

  @container main-container (min-width: 500px) {
    font-size: 1.125rem;
  }
`;

interface TextProps {
  children: React.ReactNode;
  style?: React.CSSProperties;
}

// Logicless component - only presentation
export const Text = ({ children, style }: TextProps) => {
  return <TextElement style={style}>{children}</TextElement>;
};
