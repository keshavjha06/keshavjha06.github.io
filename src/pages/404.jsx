import { Link } from 'react-router';
import styled from 'styled-components';
import Button from '@components/button';
import Layout from '@components/layout';

const Section = styled.section`
  display: grid;
  gap: 32px;
  align-content: center;
  justify-items: start;
  min-height: 75vh;
  padding: var(--band) var(--gutter);
  background: var(--fail);
  color: var(--on-field);

  h1 {
    font-size: clamp(42px, 8vw, 96px);
    font-weight: 800;
    font-stretch: 116%;
    letter-spacing: -0.035em;
  }

  dl {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    gap: 6px 24px;
    margin: 0;
    font: 400 17px/1.5 var(--mono);
  }

  dd {
    margin: 0;
  }
`;

const NotFoundPage = () => (
  <Layout title="Page not found">
    <Section>
      <h1>This page failed</h1>
      <dl>
        <dt>Expected</dt>
        <dd>a page at this address</dd>
        <dt>Received</dt>
        <dd>404, not found</dd>
      </dl>
      <Button as={Link} $solid to="/">
        Go to the home page
      </Button>
    </Section>
  </Layout>
);

export default NotFoundPage;
