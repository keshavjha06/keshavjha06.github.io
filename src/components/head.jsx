import { useLocation } from 'react-router';
import { siteMetadata as site } from '@config';

const Head = ({ title }) => {
  const { pathname } = useLocation();
  const fullTitle = title ? `${title} | ${site.title}` : site.title;
  const image = site.siteUrl + site.image;
  const url = site.siteUrl + pathname.replace(/(.)\/$/, '$1');

  return (
    <>
      <title>{fullTitle}</title>
      <meta name="description" content={site.description} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={site.description} />
      <meta property="og:image" content={image} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:creator" content={site.twitterUsername} />
      <meta name="google-site-verification" content="dLafsjsd1BQ2bvzD3zRvisHtU8ql1A1S2Xk31H1YcZk" />
    </>
  );
};

export default Head;
