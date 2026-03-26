import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { motion, useScroll, useSpring } from 'framer-motion';
import Background from './components/Background';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import LandingPage from './features/landing/LandingPage';
import StartupsPage from './features/startups/StartupsPage';
import ProgramsPage from './features/programs/ProgramsPage';
import ResourcesPage from './features/resources/ResourcesPage';
import EventsPage from './features/events/EventsPage';
import AboutPage from './features/about/AboutPage';

function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const { pathname } = useLocation();

  // Scroll to top on route change
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <main className="min-h-screen bg-[#FFFFFF] selection:bg-[#4280F4] selection:text-white relative overflow-x-hidden">
      {/* Scroll Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-[#4280F4] z-[110] origin-left shadow-[0_0_8px_rgba(66,128,244,0.6)]"
        style={{ scaleX }}
      />

      <Background />
      <Navbar />
      
      <div className="relative">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/startups" element={<StartupsPage />} />
          <Route path="/programs" element={<ProgramsPage />} />
          <Route path="/resources-page" element={<ResourcesPage />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="*" element={<LandingPage />} />
        </Routes>
        
        <Footer />
      </div>
    </main>


  );
}

export default App;
