import { css } from 'styled-components';

// Fonts are subset to Latin (plus a few typographic symbols) and shipped as
// woff2 only, which every current browser supports.
import CalibreRegular from '@fonts/Calibre/Calibre-Regular.woff2';
import CalibreMedium from '@fonts/Calibre/Calibre-Medium.woff2';
import CalibreSemibold from '@fonts/Calibre/Calibre-Semibold.woff2';
import CalibreRegularItalic from '@fonts/Calibre/Calibre-RegularItalic.woff2';
import CalibreMediumItalic from '@fonts/Calibre/Calibre-MediumItalic.woff2';
import CalibreSemiboldItalic from '@fonts/Calibre/Calibre-SemiboldItalic.woff2';
import SFMonoRegular from '@fonts/SFMono/SFMono-Regular.woff2';
import SFMonoSemibold from '@fonts/SFMono/SFMono-Semibold.woff2';
import SFMonoRegularItalic from '@fonts/SFMono/SFMono-RegularItalic.woff2';
import SFMonoSemiboldItalic from '@fonts/SFMono/SFMono-SemiboldItalic.woff2';

const faces = [
  ['Calibre', 400, 'normal', CalibreRegular],
  ['Calibre', 500, 'normal', CalibreMedium],
  ['Calibre', 600, 'normal', CalibreSemibold],
  ['Calibre', 400, 'italic', CalibreRegularItalic],
  ['Calibre', 500, 'italic', CalibreMediumItalic],
  ['Calibre', 600, 'italic', CalibreSemiboldItalic],
  ['SF Mono', 400, 'normal', SFMonoRegular],
  ['SF Mono', 600, 'normal', SFMonoSemibold],
  ['SF Mono', 400, 'italic', SFMonoRegularItalic],
  ['SF Mono', 600, 'italic', SFMonoSemiboldItalic],
];

const Fonts = css`
  ${faces
    .map(
      ([family, weight, style, url]) => `
        @font-face {
          font-family: '${family}';
          src: url(${url}) format('woff2');
          font-weight: ${weight};
          font-style: ${style};
          font-display: swap;
        }
      `,
    )
    .join('')}
`;

export default Fonts;
