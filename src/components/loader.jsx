import styled from 'styled-components';
import { IconLoader } from '@components/icons';

// Shown while <html> has `is-loading`, set by the inline script in index.html.
const inOutQuart = 'cubic-bezier(0.77, 0, 0.175, 1)';

const StyledLoader = styled.div`
  ${({ theme }) => theme.mixins.flexCenter};
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  background-color: var(--dark-navy);
  z-index: 99;
  display: none;

  html.is-loading & {
    display: flex;
    animation: loader-out 200ms ${inOutQuart} 3300ms forwards;
  }

  .logo-wrapper {
    width: max-content;
    max-width: 100px;
    animation: fadein 250ms var(--easing) backwards;

    svg {
      display: block;
      width: 100%;
      height: 100%;
      margin: 0 auto;
      fill: none;
      user-select: none;
      animation: logo-out 300ms ${inOutQuart} 3000ms forwards;
    }

    .hex {
      stroke-dasharray: 1;
      animation: draw 1500ms ${inOutQuart} 300ms both;
    }

    #K {
      animation: fadein 700ms ${inOutQuart} 1800ms both;
    }
  }

  @keyframes draw {
    from {
      stroke-dashoffset: 1;
    }
    to {
      stroke-dashoffset: 0;
    }
  }

  @keyframes logo-out {
    to {
      opacity: 0;
      transform: scale(0.1);
    }
  }

  @keyframes loader-out {
    to {
      opacity: 0;
    }
  }
`;

const Loader = () => (
  <StyledLoader className="loader" aria-hidden="true">
    <div className="logo-wrapper">
      <IconLoader />
    </div>
  </StyledLoader>
);

export default Loader;
