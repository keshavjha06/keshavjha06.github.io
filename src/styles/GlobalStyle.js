import { createGlobalStyle } from 'styled-components';
import archivo from '@fontsource-variable/archivo/files/archivo-latin-standard-normal.woff2';
import splineMono from '@fontsource-variable/spline-sans-mono/files/spline-sans-mono-latin-wght-normal.woff2';

const GlobalStyle = createGlobalStyle`
  @font-face {
    font-family: 'Archivo';
    src: url(${archivo}) format('woff2');
    font-weight: 100 900;
    font-stretch: 62% 125%;
    font-display: swap;
  }

  @font-face {
    font-family: 'Spline Sans Mono';
    src: url(${splineMono}) format('woff2');
    font-weight: 300 700;
    font-display: swap;
  }

  :root {
    color-scheme: light dark;
    --paper: #ffffff;
    --panel: #eef2ef;
    --ink: #121a16;
    --muted: #55625b;
    --rule: #cfd8d2;
    --pass: #0b6b43;
    --pass-text: #0b6b43;
    --bar: #0b6b43;
    --fail: #c4261d;
    --on-field: #ffffff;
    --sans: 'Archivo', 'Helvetica Neue', Arial, sans-serif;
    --mono: 'Spline Sans Mono', ui-monospace, Menlo, Consolas, monospace;
    --gutter: max(20px, calc((100vw - 1180px) / 2));
    --band: clamp(64px, 9vw, 120px);
  }

  @media (prefers-color-scheme: dark) {
    :root {
      --paper: #111613;
      --panel: #1b231e;
      --ink: #eaf1ec;
      --muted: #a3b1a9;
      --rule: #35413a;
      --pass-text: #62cd9b;
      --bar: #2f9d6c;
    }
  }

  *,
  *::before,
  *::after {
    box-sizing: border-box;
    min-width: 0;
  }

  html {
    scroll-padding-top: 88px;
    -webkit-text-size-adjust: 100%;
  }

  @media (prefers-reduced-motion: no-preference) {
    html {
      scroll-behavior: smooth;
    }
  }

  body {
    margin: 0;
    background: var(--paper);
    color: var(--ink);
    font: 400 17px/1.6 var(--sans);
    overflow-x: clip;
  }

  h1,
  h2,
  h3 {
    margin: 0;
    font-weight: 750;
    line-height: 1.05;
    text-wrap: balance;
  }

  h2 {
    font-size: clamp(34px, 5vw, 56px);
    font-stretch: 112%;
    letter-spacing: -0.025em;
  }

  p {
    margin: 0;
    text-wrap: pretty;
  }

  a {
    color: inherit;
    text-underline-offset: 0.2em;
    text-decoration-thickness: 1px;

    &:hover {
      text-decoration-thickness: 2px;
    }
  }

  :focus-visible {
    outline: 3px solid currentColor;
    outline-offset: 3px;
  }

  img {
    display: block;
    max-width: 100%;
    height: auto;
  }

  button,
  input {
    font: inherit;
    color: inherit;
  }

  .skip {
    position: absolute;
    z-index: 20;
    padding: 12px 20px;
    background: var(--ink);
    color: var(--paper);

    &:not(:focus) {
      clip-path: inset(50%);
    }
  }

  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }
`;

export default GlobalStyle;
