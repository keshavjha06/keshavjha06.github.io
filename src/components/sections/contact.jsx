import styled from 'styled-components';
import Button from '@components/button';
import { email } from '@config';

const Section = styled.section`
  display: grid;
  grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
  gap: 28px clamp(32px, 6vw, 80px);
  align-items: end;
  padding: var(--band) var(--gutter);
  background: var(--pass);
  color: var(--on-field);

  h2 {
    font-size: clamp(42px, 8vw, 96px);
    font-weight: 800;
    letter-spacing: -0.035em;
  }

  p {
    margin-bottom: 24px;
  }

  @media (max-width: 860px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

const Contact = () => (
  <Section id="contact">
    <h2>Get in touch</h2>
    <div>
      <p>
        My inbox is always open. Whether you have a question, a relevant role or just want to say
        hello, I&apos;ll try my best to get back to you.
      </p>
      <Button as="a" $solid href={`mailto:${email}`}>
        Mail me
      </Button>
    </div>
  </Section>
);

export default Contact;
