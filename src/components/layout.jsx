import { useEffect } from 'react';
import { useLocation, useNavigationType } from 'react-router';
import GlobalStyle from '@styles/GlobalStyle';
import Head from './head';
import Header from './header';
import Footer from './footer';

const Layout = ({ title, children }) => {
  const { hash, key } = useLocation();
  const navigation = useNavigationType();

  useEffect(() => {
    // The browser restores the position itself on load, back and forward.
    if (navigation === 'POP') {
      return;
    }
    const target = hash && document.getElementById(hash.slice(1));
    if (target) {
      target.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [hash, key, navigation]);

  return (
    <>
      <Head title={title} />
      <GlobalStyle />
      <a className="skip" href="#main">
        Skip to main content
      </a>
      <Header />
      <main id="main" tabIndex={-1} style={{ outline: 0 }}>
        {children}
      </main>
      <Footer />
    </>
  );
};

export default Layout;
