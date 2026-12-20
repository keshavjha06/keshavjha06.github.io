import { css } from 'styled-components';

// Entrance animations, done in CSS so they run on the prerendered HTML before
// any JavaScript loads. Add a class (`anim-fadeup`, `anim-fadedown`,
// `anim-fade`) and set `--delay` to stagger. While the intro loader is
// showing (`html.is-loading`), they wait at their first frame.
const TransitionStyles = css`
  @keyframes fadeup {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @keyframes fadedown {
    from {
      opacity: 0;
      transform: translateY(-20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @keyframes fadein {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }

  @media (prefers-reduced-motion: no-preference) {
    .anim-fadeup,
    .anim-fadedown,
    .anim-fade {
      animation-duration: 300ms;
      animation-timing-function: var(--easing);
      animation-delay: var(--delay, 0ms);
      animation-fill-mode: backwards;
    }

    .anim-fadeup {
      animation-name: fadeup;
    }

    .anim-fadedown {
      animation-name: fadedown;
    }

    .anim-fade {
      animation-name: fadein;
    }

    /* The staggered delays are timed to follow the intro loader; without it,
       play the same sequence faster. */
    html.no-intro .anim-fadeup,
    html.no-intro .anim-fadedown,
    html.no-intro .anim-fade {
      animation-delay: calc(var(--delay, 0ms) * 0.3);
    }

    html.is-loading .anim-fadeup,
    html.is-loading .anim-fadedown,
    html.is-loading .anim-fade {
      animation-play-state: paused;
    }
  }
`;

export default TransitionStyles;
