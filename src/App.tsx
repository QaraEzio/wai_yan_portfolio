import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Certificates from './components/Certificates';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingBubbles from './components/FloatingBubbles';
import ResumeModal from './components/ResumeModal';
import { AnimatePresence } from 'motion/react';
import { ThemeProvider } from './lib/theme';

export default function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const handleScrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <ThemeProvider>
    <div className="relative min-h-screen text-slate-800 bg-[#f7fbfe] selection:bg-blue-150 selection:text-blue-900 dark:text-slate-200 dark:bg-[#0b0f19] dark:selection:bg-blue-500/30 dark:selection:text-blue-100 transition-colors duration-300" id="applet-core-root">
      
      {/* Background Graphic Ambient Bubbles (From designs) */}
      <FloatingBubbles />

      {/* Primary Fixed Navigation */}
      <Header onResumeClick={() => setIsResumeOpen(true)} />

      {/* Main Sections flow */}
      <main className="relative z-10">
        
        {/* HERO STAGE */}
        <Hero
          onContactClick={() => handleScrollToSection('contact')}
          onProjectsClick={() => handleScrollToSection('projects')}
        />

        {/* ABOUT ME GRID */}
        <About />

        {/* SKILLS METRIC BOARD */}
        <Skills />

        {/* PROJECTS FILTER SHOWCASE */}
        <Projects />

        {/* TIMELINE BRANCHES (UCSY & PROF) */}
        <Experience />

        {/* INTERACTIVE CERTIFICATES FOLDER */}
        <Certificates />

        {/* SECURE CONTACT FORM LOG */}
        <Contact />

      </main>

      {/* GLOBAL SIGNATURE FOOTER */}
      <Footer onScrollToTop={handleScrollToTop} />

      {/* INTERACTIVE PRINTABLE RESUME POPUP */}
      <AnimatePresence>
        {isResumeOpen && (
          <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
        )}
      </AnimatePresence>

    </div>
    </ThemeProvider>
  );
}
