import styled from 'styled-components';

// For use on the coloured pass/fail fields. Render as a link with `as`.
const Button = styled.button`
  display: inline-flex;
  align-items: center;
  min-height: 52px;
  padding: 0 24px;
  border: 2px solid var(--on-field);
  border-radius: 3px;
  background: ${({ $solid }) => ($solid ? 'var(--on-field)' : 'transparent')};
  color: ${({ $solid }) => ($solid ? '#121a16' : 'var(--on-field)')};
  font-weight: 650;
  text-decoration: none;
  cursor: pointer;

  &:hover {
    background: ${({ $solid }) => ($solid ? '#dcebe3' : 'rgb(255 255 255 / 0.16)')};
  }
`;

export default Button;
