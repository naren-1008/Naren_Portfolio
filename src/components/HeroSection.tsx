import React, { useEffect, useState } from 'react';
import { portfolioConfig } from '../portfolioConfig';
import { HeroCircular3D } from './HeroCircular3D';
import { FileText } from 'lucide-react';
import { Linkedin, Github } from './Icons';

export const HeroSection: React.FC = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Staggered trigger for animations
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  const handleScrollDown = () => {
    document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' });
  };

  const hasGithub = portfolioConfig.github !== 'PASTE_GITHUB_URL_HERE';
  const hasResume = portfolioConfig.resumeUrl !== 'PASTE_RESUME_URL_HERE';

  return (
    <section 
      id="hero" 
      className="scroll-section"
      style={{
        background: 'radial-gradient(circle at 80% 20%, rgba(47, 102, 255, 0.08) 0%, transparent 50%), radial-gradient(circle at 10% 80%, rgba(168, 85, 247, 0.08) 0%, transparent 50%)'
      }}
    >
      <div 
        className="hero-layout"
        style={{
          opacity: isLoaded ? 1 : 0,
          transform: isLoaded ? 'translateY(0)' : 'translateY(30px)',
          transition: 'opacity 1s cubic-bezier(0.16, 1, 0.3, 1), transform 1s cubic-bezier(0.16, 1, 0.3, 1)'
        }}
      >
        {/* Left Side: Info */}
        <div className="hero-left">
          {/* Building Indicator */}
          <div 
            className="hero-badge animate-pulse-slow"
            style={{
              opacity: isLoaded ? 1 : 0,
              transform: isLoaded ? 'translateX(0)' : 'translateX(-20px)',
              transition: 'opacity 0.8s ease 0.3s, transform 0.8s ease 0.3s'
            }}
          >
            <span />
            Building with AI
          </div>

          <h1 
            className="hero-title"
            style={{
              opacity: isLoaded ? 1 : 0,
              transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
              transition: 'opacity 0.8s ease 0.4s, transform 0.8s ease 0.4s'
            }}
          >
            {portfolioConfig.name}
          </h1>

          <div 
            className="hero-subtitle text-gradient-cyan-blue"
            style={{
              opacity: isLoaded ? 1 : 0,
              transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
              transition: 'opacity 0.8s ease 0.5s, transform 0.8s ease 0.5s'
            }}
          >
            {portfolioConfig.title}
          </div>

          <p 
            className="hero-tagline"
            style={{
              opacity: isLoaded ? 1 : 0,
              transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
              transition: 'opacity 0.8s ease 0.6s, transform 0.8s ease 0.6s'
            }}
          >
            {portfolioConfig.tagline}
          </p>

          {/* Social and Resume Buttons */}
          <div 
            className="hero-buttons"
            style={{
              opacity: isLoaded ? 1 : 0,
              transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
              transition: 'opacity 0.8s ease 0.7s, transform 0.8s ease 0.7s'
            }}
          >
            <a
              href={portfolioConfig.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
              id="hero-linkedin-btn"
            >
              <Linkedin size={18} />
              LinkedIn
            </a>
            
            <a
              href={hasGithub ? portfolioConfig.github : '#'}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
              id="hero-github-btn"
              onClick={(e) => {
                if (!hasGithub) {
                  e.preventDefault();
                  alert("GitHub URL is not configured yet in portfolioConfig.ts. Please update GITHUB_URL there.");
                }
              }}
            >
              <Github size={18} />
              GitHub
            </a>

            <a
              href={hasResume ? portfolioConfig.resumeUrl : '#'}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
              id="hero-resume-btn"
              onClick={(e) => {
                if (!hasResume) {
                  e.preventDefault();
                  alert("Resume URL is not configured yet in portfolioConfig.ts. Please update RESUME_URL there.");
                }
              }}
            >
              <FileText size={18} />
              Resume
            </a>
          </div>
        </div>

        {/* Right Side: Photo and 3D rings */}
        <div 
          className="hero-right"
          style={{
            opacity: isLoaded ? 1 : 0,
            transform: isLoaded ? 'scale(1)' : 'scale(0.8)',
            transition: 'opacity 1.2s cubic-bezier(0.16, 1, 0.3, 1) 0.2s, transform 1.2s cubic-bezier(0.16, 1, 0.3, 1) 0.2s'
          }}
        >
          <HeroCircular3D />
        </div>
      </div>

      {/* Scroll indicator */}
      <div 
        className="scroll-indicator" 
        onClick={handleScrollDown}
      >
        <span>↓</span>
        SCROLL TO EXPLORE
      </div>
    </section>
  );
};
