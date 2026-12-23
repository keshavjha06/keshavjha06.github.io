import { Link } from 'react-router';
import { featured, projects } from 'virtual:content';
import styled from 'styled-components';
import Picture from '@components/picture';
import ProjectLinks from '@components/project-links';
import ProjectList from '@components/project-list';

const listed = projects.filter(({ frontmatter }) => frontmatter.showInProjects !== false);

const Section = styled.section`
  padding: var(--band) var(--gutter);

  > h2 {
    margin-bottom: clamp(28px, 4vw, 48px);
  }

  > h3 {
    margin: clamp(56px, 7vw, 88px) 0 24px;
    font-size: 28px;
  }

  .all {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    margin-top: 20px;
    font-weight: 600;
  }
`;

const Showcase = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 48px 32px;

  article:first-child {
    grid-column: 1 / -1;
    display: grid;
    grid-template-columns: minmax(0, 2fr) minmax(0, 1fr);
    gap: 32px;
    align-items: end;
  }

  img {
    width: 100%;
    aspect-ratio: 16 / 9;
    object-fit: cover;
    object-position: top;
    border: 1px solid var(--rule);
    border-radius: 3px;
  }

  h3 {
    margin: 18px 0 8px;
    font-size: clamp(24px, 3vw, 34px);
  }

  .tech {
    margin-top: 10px;
    color: var(--muted);
    font: 400 14px/1.5 var(--mono);
  }

  @media (max-width: 720px) {
    &,
    article:first-child {
      grid-template-columns: minmax(0, 1fr);
    }

    article:first-child {
      gap: 0;
    }
  }
`;

const Projects = () => (
  <Section id="projects">
    <h2>Things I&apos;ve built</h2>
    <Showcase>
      {featured.map(({ frontmatter, html }, i) => (
        <article key={frontmatter.title}>
          <Picture
            image={frontmatter.cover}
            sizes={i ? '(max-width: 720px) 95vw, 580px' : '(max-width: 720px) 95vw, 770px'}
            alt={`Screenshot of ${frontmatter.title}`}
          />
          <div>
            <h3>{frontmatter.title}</h3>
            <div dangerouslySetInnerHTML={{ __html: html }} />
            <p className="tech">{frontmatter.tech.join(', ')}</p>
            <ProjectLinks project={frontmatter} />
          </div>
        </article>
      ))}
    </Showcase>
    <h3>More projects</h3>
    <ProjectList projects={listed} />
    <Link to="/archive" className="all">
      See the full archive, including test frameworks
    </Link>
  </Section>
);

export default Projects;
