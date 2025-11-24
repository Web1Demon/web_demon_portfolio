
import Header from './components/Layout/Header';
import Footer from './components/Layout/Footer';
import Background from './components/Layout/Background';
import Hero from './components/Sections/Hero';
import Expertise from './components/Sections/Expertise';
import Work from './components/Sections/Work';
import Experience from './components/Sections/Experience';
import Contact from './components/Sections/Contact';
import MouseFollower from './components/Visuals/MouseFollower';

import DemonText from './components/Visuals/DemonText';
import ScrollToTop from './components/Visuals/ScrollToTop';

function App() {
  return (
    <div className="relative min-h-screen text-white">
      <Background />
      <MouseFollower />
      <ScrollToTop />
      <Header />
      
      <main>
        <Hero />
        <Expertise />
        <Work />
        <Experience />
        <DemonText />
        <Contact />
      </main>
      
      <Footer />
    </div>
  );
}

export default App;
