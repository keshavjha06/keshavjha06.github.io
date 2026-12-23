import { Link } from 'react-router';
import styled from 'styled-components';
import { navLinks, resume } from '@config';
import Logo from './logo';

const Bar = styled.header`
  position: sticky;
  top: 0;
  z-index: 10;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  column-gap: 28px;
  padding: 12px var(--gutter);
  background: var(--paper);
  border-bottom: 1px solid var(--rule);
  font-size: 16px;
  font-weight: 550;

  a {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    text-decoration: none;

    &:hover {
      text-decoration: underline;
    }
  }

  .home {
    gap: 12px;
    margin-right: auto;
    color: var(--pass-text);
    font-weight: 750;

    span {
      color: var(--ink);
    }
  }

  nav {
    display: flex;
    gap: 28px;
  }

  @media (max-width: 720px) {
    position: static;

    nav {
      order: 3;
      width: 100%;
      justify-content: space-between;
      gap: 8px;
    }
  }
`;

const Header = () => (
  <Bar>
    <Link to="/" className="home">
      <Logo />
      <span>Keshav Jha</span>
    </Link>
    <nav aria-label="Main">
      {navLinks.map(({ name, to }) => (
        <Link key={to} to={to}>
          {name}
        </Link>
      ))}
    </nav>
    <a href={resume} target="_blank" rel="noopener noreferrer">
      Resume
    </a>
  </Bar>
);

export default Header;
