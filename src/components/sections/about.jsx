import styled from 'styled-components';
import avatar from '@images/me.jpeg?w=400;800&format=avif;webp&as=picture';
import Picture from '@components/picture';
import { coverage, languages, layers } from '@config';

const Section = styled.section`
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  gap: 40px clamp(40px, 7vw, 96px);
  padding: var(--band) var(--gutter);

  .bio {
    display: grid;
    gap: 20px;
    align-content: start;
  }

  .bio img {
    width: 100%;
    max-width: 420px;
    margin-bottom: 12px;
    border-radius: 3px;
  }

  @media (max-width: 860px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

const Matrix = styled.table`
  width: 100%;
  border-collapse: collapse;
  table-layout: fixed;

  caption {
    padding-bottom: 20px;
    text-align: left;
  }

  caption strong {
    display: block;
    font-size: 24px;
    font-weight: 700;
    line-height: 1.2;
  }

  th {
    font-weight: 550;
    text-align: left;
  }

  thead th {
    padding: 0 0 10px;
    color: var(--muted);
    font-size: 14px;
    text-align: center;
  }

  thead th:first-child {
    width: 34%;
    text-align: left;
  }

  tbody tr {
    border-top: 1px solid var(--rule);
  }

  tbody th {
    padding: 11px 8px 11px 0;
    font-size: 16px;
    line-height: 1.3;
  }

  td {
    padding: 3px;
  }

  td span {
    display: block;
    height: 34px;
    border-radius: 2px;
    background: var(--panel);
  }

  td.covered span {
    background: var(--bar);
  }

  @media (max-width: 480px) {
    thead th {
      font-size: 13px;
    }

    tbody th {
      font-size: 15px;
    }

    td {
      padding: 2px;
    }
  }
`;

const About = () => (
  <Section id="about">
    <div className="bio">
      <Picture image={avatar} sizes="(max-width: 860px) 90vw, 420px" alt="Keshav Jha" />
      <h2>About me</h2>
      <p>
        I&apos;m a Software Development Engineer in Test with experience across the full quality
        stack, from manual and functional testing to building scalable automation frameworks from
        scratch.
      </p>
      <p>
        I care about building tests that are fast, readable, and actually catch issues before they
        become someone else&apos;s problem.
      </p>
    </div>
    <div>
      <Matrix>
        <caption>
          <strong>What I test, and with what</strong>
          Written in {languages.slice(0, -1).join(', ')} and {languages.at(-1)}.
        </caption>
        <thead>
          <tr>
            <th scope="col">Tool</th>
            {layers.map(layer => (
              <th key={layer} scope="col">
                {layer}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {coverage.map(({ tool, covers }) => (
            <tr key={tool}>
              <th scope="row">{tool}</th>
              {layers.map(layer => {
                const covered = covers.includes(layer);
                return (
                  <td key={layer} className={covered ? 'covered' : undefined}>
                    <span>{covered && <span className="sr-only">Yes</span>}</span>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </Matrix>
    </div>
  </Section>
);

export default About;
