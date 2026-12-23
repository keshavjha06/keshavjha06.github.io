import { useRef, useState } from 'react';
import styled from 'styled-components';
import Button from '@components/button';
import { email } from '@config';

// Fills 53 columns x 12 rows on desktop.
const TESTS = 636;
const BLAST_RADIUS = 2.3;

const Field = styled.section`
  padding: clamp(40px, 6vw, 76px) var(--gutter) clamp(32px, 4vw, 48px);
  background: ${({ $broken }) => ($broken ? 'var(--fail)' : 'var(--pass)')};
  color: var(--on-field);
  transition: background-color 0.25s;

  .hello {
    font-size: clamp(18px, 2vw, 22px);
    font-weight: 550;
  }

  h1 {
    max-width: 13em;
    margin: 12px 0 28px;
    font-size: clamp(42px, 8vw, 96px);
    font-weight: 800;
    font-stretch: 116%;
    letter-spacing: -0.035em;
    line-height: 0.98;
  }

  .intro {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    gap: 28px 48px;
    align-items: end;
  }

  .intro p {
    max-width: 36em;
    font-size: clamp(17px, 1.6vw, 19px);
  }

  .actions {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
  }

  .caption {
    margin-top: 14px;
    font: 400 14px/1.5 var(--mono);
  }

  @media (max-width: 860px) {
    .intro {
      grid-template-columns: minmax(0, 1fr);
    }
  }
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(53, minmax(0, 1fr));
  gap: clamp(2px, 0.3vw, 4px);
  margin-top: clamp(32px, 4vw, 52px);
  cursor: crosshair;

  i {
    aspect-ratio: 1;
    background: #fff;
    opacity: 0.3;
  }

  i:nth-child(3n + 1) {
    opacity: 0.42;
  }

  i:nth-child(7n + 2) {
    opacity: 0.62;
  }

  i:nth-child(11n + 5) {
    opacity: 0.2;
  }

  i:hover {
    opacity: 1;
  }

  i.failed {
    background: #1d0705;
    opacity: 1;
  }

  @media (max-width: 720px) {
    grid-template-columns: repeat(30, minmax(0, 1fr));
  }

  @media (prefers-reduced-motion: no-preference) {
    animation: run 1.5s steps(53) both;
  }

  @keyframes run {
    from {
      clip-path: inset(0 100% 0 0);
    }
    to {
      clip-path: inset(0);
    }
  }
`;

const Hero = () => {
  const grid = useRef(null);
  const [run, setRun] = useState(0);
  const [failure, setFailure] = useState(null);

  const breakAt = index => {
    const columns = getComputedStyle(grid.current).gridTemplateColumns.split(' ').length;
    setFailure({ index, columns });
  };

  const isFailed = i => {
    if (!failure) {
      return false;
    }
    const { index, columns } = failure;
    const dx = (i % columns) - (index % columns);
    const dy = Math.floor(i / columns) - Math.floor(index / columns);
    return Math.hypot(dx, dy) < BLAST_RADIUS;
  };

  const onGridClick = event => {
    const index = [...grid.current.children].indexOf(event.target);
    if (index >= 0) {
      breakAt(index);
    }
  };

  const onToggle = () => {
    if (failure) {
      setFailure(null);
      setRun(run + 1);
    } else {
      breakAt(Math.floor(Math.random() * TESTS));
    }
  };

  return (
    <Field $broken={Boolean(failure)}>
      <p className="hello">Namaste! I&apos;m Keshav Jha, an SDET.</p>
      <h1>I break things before your users do.</h1>
      <div className="intro">
        <p>
          I design and build test automation across web, mobile, API and database layers, mostly
          with Playwright, Selenium and Appium. Currently a Senior QA Engineer at{' '}
          <a href="https://www.ggwp.com/" target="_blank" rel="noopener noreferrer">
            GGWP
          </a>
          .
        </p>
        <div className="actions">
          <Button as="a" $solid href={`mailto:${email}`}>
            Mail me
          </Button>
          <Button type="button" onClick={onToggle}>
            {failure ? 'Fix and rerun' : 'Break something'}
          </Button>
        </div>
      </div>
      <Grid key={run} ref={grid} onClick={onGridClick} aria-hidden="true">
        {Array.from({ length: TESTS }, (_, i) => (
          <i key={i} className={isFailed(i) ? 'failed' : undefined} />
        ))}
      </Grid>
      <p className="caption" role="status">
        {failure
          ? `Test ${failure.index + 1} failed. Good: you found it, not a user.`
          : 'Every square is a passing test. Click one to break it.'}
      </p>
    </Field>
  );
};

export default Hero;
