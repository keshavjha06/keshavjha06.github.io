import Layout from '@components/layout';
import Hero from '@components/sections/hero';
import About from '@components/sections/about';
import Experience from '@components/sections/experience';
import Projects from '@components/sections/projects';
import Contact from '@components/sections/contact';

const IndexPage = () => (
  <Layout>
    <Hero />
    <About />
    <Experience />
    <Projects />
    <Contact />
  </Layout>
);

export default IndexPage;
