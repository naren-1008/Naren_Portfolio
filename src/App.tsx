import React, { useState, useEffect } from 'react';
import { Background3D } from './components/Background3D';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ClubSection } from './components/ClubSection';
import { ContactSection } from './components/ContactSection';

export const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const sections = ['hero', 'skills', 'projects', 'clubs', 'contact'];
    
    const observerOptions = {
      root: null, // viewport
      rootMargin: '0px',
      threshold: 0.5, // Trigger when 50% of the section is visible
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el) observer.unobserve(el);
      });
    };
  }, []);

  return (
    <>
      {/* Immersive background Three.js Canvas */}
      <Background3D />

      {/* Floating Navbar */}
      <Navbar activeSection={activeSection} />

      {/* Scroll Snapped Layout Wrapper */}
      <main className="scroll-container">
        <HeroSection />
        <SkillsSection />
        <ProjectsSection />
        <ClubSection />
        <ContactSection />
      </main>
    </>
  );
};

export default App;
