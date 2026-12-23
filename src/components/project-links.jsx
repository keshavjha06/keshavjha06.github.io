import styled from 'styled-components';

const Links = styled.p`
  display: flex;
  flex-wrap: wrap;
  gap: 0 20px;
  font-weight: 600;

  a {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    color: var(--pass-text);
  }
`;

const ProjectLinks = ({ project: { title, external, github } }) => (
  <Links>
    {external && (
      <a href={external} target="_blank" rel="noopener noreferrer">
        Live site<span className="sr-only"> of {title}</span>
      </a>
    )}
    {github && (
      <a href={github} target="_blank" rel="noopener noreferrer">
        Source<span className="sr-only"> of {title}</span>
      </a>
    )}
  </Links>
);

export default ProjectLinks;
