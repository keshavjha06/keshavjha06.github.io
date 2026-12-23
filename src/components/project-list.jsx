import styled from 'styled-components';
import ProjectLinks from './project-links';

const List = styled.ul`
  margin: 0;
  padding: 0;
  border-bottom: 1px solid var(--rule);
  list-style: none;

  li {
    display: grid;
    grid-template-columns: 56px minmax(0, 7fr) minmax(0, 4fr) 170px;
    gap: 4px 24px;
    align-items: baseline;
    padding: 18px 0;
    border-top: 1px solid var(--rule);
  }

  .year,
  .tech {
    color: var(--muted);
    font: 400 14px/1.5 var(--mono);
  }

  h3 {
    margin-bottom: 6px;
    font-size: 21px;
    font-weight: 700;
    line-height: 1.2;
  }

  @media (max-width: 860px) {
    li {
      grid-template-columns: 48px minmax(0, 1fr);
      column-gap: 12px;
    }

    li > :nth-child(n + 3) {
      grid-column: 2;
    }
  }
`;

const ProjectList = ({ projects }) => (
  <List>
    {projects.map(({ frontmatter, html }) => (
      <li key={frontmatter.title}>
        <span className="year">{frontmatter.date.slice(0, 4)}</span>
        <div>
          <h3>{frontmatter.title}</h3>
          <div dangerouslySetInnerHTML={{ __html: html }} />
        </div>
        <p className="tech">{frontmatter.tech.join(', ')}</p>
        <ProjectLinks project={frontmatter} />
      </li>
    ))}
  </List>
);

export default ProjectList;
