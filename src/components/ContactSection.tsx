import React from 'react';
import { portfolioConfig } from '../portfolioConfig';
import { Mail, FileText } from 'lucide-react';
import { Linkedin, Github } from './Icons';

export const ContactSection: React.FC = () => {
  const hasGithub = portfolioConfig.github !== 'PASTE_GITHUB_URL_HERE';
  const hasResume = portfolioConfig.resumeUrl !== 'PASTE_RESUME_URL_HERE';

  return (
    <section 
      id="contact" 
      className="scroll-section"
      style={{
        background: 'radial-gradient(circle at 50% 50%, rgba(47, 102, 255, 0.08) 0%, transparent 60%)',
        justifyContent: 'space-between' // Push footer to the bottom of the section
      }}
    >
      {/* Spacer to align center */}
      <div style={{ height: '4rem' }} />

      <div className="contact-layout">
        <div className="contact-card glass-panel glow-on-hover animate-pulse-slow">
          <h2 className="contact-heading text-gradient-cyan-purple">
            LET'S BUILD SOMETHING INTELLIGENT.
          </h2>
          <p className="contact-subheading">
            Open to AI engineering opportunities, collaborations and interesting ideas.
          </p>

          <div className="contact-links-grid">
            <a 
              href={`mailto:${portfolioConfig.email}`} 
              className="btn-secondary contact-item glow-on-hover"
              id="contact-email-link"
            >
              <Mail size={20} />
              <span>{portfolioConfig.email}</span>
            </a>

            <a 
              href={portfolioConfig.linkedin} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn-secondary contact-item glow-on-hover"
              id="contact-linkedin-link"
            >
              <Linkedin size={20} />
              <span>LinkedIn</span>
            </a>

            <a 
              href={hasGithub ? portfolioConfig.github : '#'} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn-secondary contact-item glow-on-hover"
              id="contact-github-link"
              onClick={(e) => {
                if (!hasGithub) {
                  e.preventDefault();
                  alert("GitHub URL is not configured yet in portfolioConfig.ts. Please update GITHUB_URL there.");
                }
              }}
            >
              <Github size={20} />
              <span>GitHub</span>
            </a>

            <a 
              href={hasResume ? portfolioConfig.resumeUrl : '#'} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn-secondary contact-item glow-on-hover"
              id="contact-resume-link"
              onClick={(e) => {
                if (!hasResume) {
                  e.preventDefault();
                  alert("Resume URL is not configured yet in portfolioConfig.ts. Please update RESUME_URL there.");
                }
              }}
            >
              <FileText size={20} />
              <span>Resume PDF</span>
            </a>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-left">
          © 2026 Naren E. All rights reserved.
        </div>
        <div className="footer-center">
          AI Engineer • Generative AI • Full-Stack Development
        </div>
        <div className="footer-right">
          <a
            href={portfolioConfig.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-social-link"
            id="footer-linkedin-btn"
            aria-label="LinkedIn"
          >
            <Linkedin size={18} />
          </a>
          <a
            href={hasGithub ? portfolioConfig.github : '#'}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-social-link"
            id="footer-github-btn"
            aria-label="GitHub"
            onClick={(e) => {
              if (!hasGithub) {
                e.preventDefault();
                alert("GitHub URL is not configured yet in portfolioConfig.ts");
              }
            }}
          >
            <Github size={18} />
          </a>
        </div>
      </footer>
    </section>
  );
};
