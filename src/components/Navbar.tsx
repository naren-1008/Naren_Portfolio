import React from 'react';
import { portfolioConfig } from '../portfolioConfig';
import { Mail } from 'lucide-react';
import { Linkedin, Github } from './Icons';

interface NavbarProps {
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection }) => {
  const sections = [
    { id: 'hero', label: 'Home' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'clubs', label: 'Beyond Code' },
    { id: 'contact', label: 'Thank You' },
  ];

  const handleNavClick = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="navbar glass-panel animate-pulse-slow">
      <a href="#hero" className="navbar-brand" onClick={(e) => { e.preventDefault(); handleNavClick('hero'); }}>
        NAREN<span>.E</span>
      </a>

      <ul className="navbar-links">
        {sections.map((sec) => (
          <li key={sec.id}>
            <span
              className={`navbar-link ${activeSection === sec.id ? 'active' : ''}`}
              onClick={() => handleNavClick(sec.id)}
            >
              {sec.label}
            </span>
          </li>
        ))}
      </ul>

      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        <a
          href={portfolioConfig.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="footer-social-link"
          id="nav-linkedin-btn"
          aria-label="LinkedIn Profile"
        >
          <Linkedin size={18} />
        </a>
        <a
          href={portfolioConfig.github !== 'PASTE_GITHUB_URL_HERE' ? portfolioConfig.github : '#'}
          target="_blank"
          rel="noopener noreferrer"
          className="footer-social-link"
          id="nav-github-btn"
          aria-label="GitHub Profile"
          onClick={(e) => {
            if (portfolioConfig.github === 'PASTE_GITHUB_URL_HERE') {
              e.preventDefault();
              alert("GitHub URL is not configured yet in portfolioConfig.ts");
            }
          }}
        >
          <Github size={18} />
        </a>
        <a
          href={`mailto:${portfolioConfig.email}`}
          className="footer-social-link"
          id="nav-mail-btn"
          aria-label="Send Email"
        >
          <Mail size={18} />
        </a>
      </div>
    </nav>
  );
};
