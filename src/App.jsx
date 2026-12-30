import { MotionConfig } from 'motion/react';
import CasePage, { ProjectPage } from './components/CasePage.jsx';
import Nav from './components/Nav.jsx';
import About from './pages/About.jsx';
import Missing from './pages/Missing.jsx';
import ResearchPage from './pages/ResearchPage.jsx';
import Contact from './sections/Contact.jsx';
import Experience from './sections/Experience.jsx';
import Hero from './sections/Hero.jsx';
import Index from './sections/Index.jsx';
import Research from './sections/Research.jsx';
import Skills from './sections/Skills.jsx';
import Work from './sections/Work.jsx';

const Home = () => <><Hero /><Work /><Index /><Skills /><Research /><Experience /></>;

export default function App({ page }) {
  const home = page.type === 'home';
  return (
    <MotionConfig reducedMotion="user" transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
      <a href={home ? '#work' : '#main'} className="btn fixed top-3 left-3 z-[60] -translate-y-24 focus:translate-y-0">{home ? 'Skip to projects' : 'Skip to content'}</a>
      <Nav home={home} here={page.type === 'project' ? 'projects' : page.type === 'research' ? 'research' : null} />
      <main id="main">
        {home && <Home />}
        {page.type === 'project' && <ProjectPage id={page.id} />}
        {page.type === 'about' && <About />}
        {page.type === 'research' && <ResearchPage />}
        {page.type === 'missing' && <Missing />}
      </main>
      <Contact />
      {home && <CasePage />}
    </MotionConfig>
  );
}
