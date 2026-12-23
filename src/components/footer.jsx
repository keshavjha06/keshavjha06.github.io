import styled from 'styled-components';
import { socialLinks } from '@config';

const Strip = styled.footer`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 28px;
  padding: 24px var(--gutter);
  font-size: 16px;

  ul {
    display: flex;
    flex-wrap: wrap;
    gap: 0 24px;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  a {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
  }
`;

const Footer = () => (
  <Strip>
    <p>Designed and built by Keshav Jha</p>
    <ul>
      {socialLinks.map(({ name, url }) => (
        <li key={name}>
          <a href={url} target="_blank" rel="noopener noreferrer">
            {name}
          </a>
        </li>
      ))}
    </ul>
  </Strip>
);

export default Footer;
