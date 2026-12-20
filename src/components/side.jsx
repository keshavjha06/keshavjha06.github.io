import { cloneElement } from 'react';
import styled from 'styled-components';
import { anim, loaderDelay } from '@utils';

const StyledSideElement = styled.div`
  width: 40px;
  position: fixed;
  bottom: 0;
  left: ${props => (props.$orientation === 'left' ? '40px' : 'auto')};
  right: ${props => (props.$orientation === 'left' ? 'auto' : '40px')};
  z-index: 10;
  color: var(--light-slate);

  @media (max-width: 1080px) {
    left: ${props => (props.$orientation === 'left' ? '20px' : 'auto')};
    right: ${props => (props.$orientation === 'left' ? 'auto' : '20px')};
  }

  @media (max-width: 768px) {
    display: none;
  }
`;

const Side = ({ children, isHome, orientation }) => {
  const { className, style } = anim('fade', loaderDelay);

  return (
    <StyledSideElement $orientation={orientation}>
      {isHome ? cloneElement(children, { className, style }) : children}
    </StyledSideElement>
  );
};

export default Side;
