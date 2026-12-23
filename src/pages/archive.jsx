import { useState } from 'react';
import { projects } from 'virtual:content';
import styled from 'styled-components';
import Layout from '@components/layout';
import ProjectList from '@components/project-list';

const Section = styled.section`
  min-height: 80vh;
  padding: clamp(40px, 6vw, 76px) var(--gutter) var(--band);

  h1 {
    margin-bottom: 28px;
    font-size: clamp(42px, 8vw, 88px);
    font-weight: 800;
    font-stretch: 116%;
    letter-spacing: -0.035em;
  }

  label {
    display: block;
    margin-bottom: 8px;
    font-weight: 600;
  }

  input {
    width: 100%;
    max-width: 440px;
    min-height: 48px;
    padding: 0 14px;
    border: 2px solid var(--ink);
    border-radius: 3px;
    background: var(--paper);
  }

  .count {
    margin: 12px 0 28px;
    color: var(--muted);
  }
`;

const matches = ({ frontmatter: { title, tech, date } }, query) =>
  [title, ...tech, date.slice(0, 4)].join(' ').toLowerCase().includes(query);

const ArchivePage = () => {
  const [query, setQuery] = useState('');
  const shown = projects.filter(project => matches(project, query.trim().toLowerCase()));

  return (
    <Layout title="Archive">
      <Section>
        <h1>Project archive</h1>
        <label htmlFor="filter">Filter by name, tool or year</label>
        <input
          id="filter"
          type="search"
          autoComplete="off"
          placeholder="Selenium"
          value={query}
          onChange={event => setQuery(event.target.value)}
        />
        <p className="count" role="status">
          {shown.length
            ? `Showing ${shown.length} of ${projects.length} projects`
            : 'No projects match. Try a tool such as Java or ReactJS.'}
        </p>
        {shown.length > 0 && <ProjectList projects={shown} />}
      </Section>
    </Layout>
  );
};

export default ArchivePage;
