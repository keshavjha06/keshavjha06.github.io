import { jobs } from 'virtual:content';
import styled from 'styled-components';

const Section = styled.section`
  padding: var(--band) var(--gutter);
  background: var(--panel);

  h2 {
    margin-bottom: clamp(28px, 4vw, 48px);
  }
`;

const Run = styled.details`
  border-top: 1px solid var(--rule);

  &:last-of-type {
    border-bottom: 1px solid var(--rule);
  }

  summary {
    display: grid;
    grid-template-columns: 24px minmax(0, 1fr) auto;
    gap: 4px 20px;
    align-items: center;
    padding: 22px 0;
    cursor: pointer;
    list-style: none;

    &::-webkit-details-marker {
      display: none;
    }

    &:hover h3 {
      text-decoration: underline;
      text-decoration-thickness: 2px;
      text-underline-offset: 0.18em;
    }
  }

  .marker {
    width: 11px;
    height: 11px;
    border: solid var(--pass-text);
    border-width: 0 3px 3px 0;
    transform: rotate(-45deg);
    transition: transform 0.15s;
  }

  &[open] .marker {
    transform: translateY(-3px) rotate(45deg);
  }

  h3 {
    font-size: clamp(22px, 2.6vw, 30px);
  }

  .role,
  .range {
    line-height: 1.4;
  }

  .role {
    color: var(--muted);
  }

  .log {
    max-width: 46em;
    padding: 4px 0 36px 44px;
  }

  .log ul {
    display: grid;
    gap: 10px;
    margin: 0 0 20px;
    padding-left: 20px;
  }

  .log li::marker {
    color: var(--pass-text);
  }

  .log p + p {
    margin-top: 16px;
  }

  @media (max-width: 720px) {
    summary {
      grid-template-columns: 24px minmax(0, 1fr);
      column-gap: 12px;
    }

    .range {
      grid-column: 2;
    }

    .log {
      padding-left: 0;
    }
  }
`;

const Experience = () => (
  <Section id="experience">
    <h2>Experience</h2>
    {jobs.map(({ frontmatter: { company, title, range, url }, html }, i) => (
      <Run key={company} open={i === 0}>
        <summary>
          <span className="marker" />
          <div>
            <h3>{company}</h3>
            <p className="role">{title}</p>
          </div>
          <p className="range">{range}</p>
        </summary>
        <div className="log">
          <div dangerouslySetInnerHTML={{ __html: html }} />
          {url && (
            <p>
              <a href={url} target="_blank" rel="noopener noreferrer">
                Visit {company}
              </a>
            </p>
          )}
        </div>
      </Run>
    ))}
  </Section>
);

export default Experience;
