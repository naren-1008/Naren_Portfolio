import React, { useState } from 'react';
import { portfolioConfig } from '../portfolioConfig';
import { ExternalLink, X } from 'lucide-react';
import { Github } from './Icons';

interface Project {
  id: string;
  title: string;
  label: string;
  shortDesc: string;
  longDesc: string;
  tech: string[];
  githubUrl?: string;
  liveUrl?: string;
  subtitle?: string;
}

export const ProjectsSection: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [tiltStyles, setTiltStyles] = useState<{ [key: string]: string }>({});

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>, id: string) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    
    // Normalized position relative to center (-0.5 to 0.5)
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    
    // Calculate rotation angles (max 15 degrees)
    const rotateY = x * 15;
    const rotateX = y * -15;
    
    setTiltStyles(prev => ({
      ...prev,
      [id]: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.03)`
    }));
  };

  const handleMouseLeave = (id: string) => {
    setTiltStyles(prev => ({
      ...prev,
      [id]: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)'
    }));
  };

  const hasGithubLink = (url?: string) => !!url && url !== 'PROJECT_GITHUB_URL_HERE';
  const hasLiveLink = (url?: string) => !!url && url !== 'PROJECT_LIVE_URL_HERE';

  return (
    <section 
      id="projects" 
      className="scroll-section"
      style={{
        background: 'radial-gradient(circle at 80% 80%, rgba(47, 102, 255, 0.08) 0%, transparent 40%), radial-gradient(circle at 20% 20%, rgba(0, 240, 255, 0.08) 0%, transparent 40%)'
      }}
    >
      <div className="section-header">
        <h2 className="section-title text-gradient-cyan-blue">PROJECTS</h2>
        <p className="section-subtitle">A few systems I've built and explored.</p>
      </div>

      <div className="projects-layout">
        {/* Project grid */}
        <div className="projects-grid">
          {portfolioConfig.projects.map((proj) => {
            const isFeatured = proj.id === 'placement-system';
            const style = tiltStyles[proj.id] || 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)';
            
            return (
              <div
                key={proj.id}
                className={`project-card glass-panel glow-on-hover ${isFeatured ? 'featured' : ''}`}
                style={{ 
                  transform: style,
                  transition: 'transform 0.1s ease-out, border-color 0.3s ease, box-shadow 0.3s ease'
                }}
                onMouseMove={(e) => handleMouseMove(e, proj.id)}
                onMouseLeave={() => handleMouseLeave(proj.id)}
                onClick={() => setSelectedProject(proj)}
              >
                <div>
                  <div className="project-label">{proj.label}</div>
                  <h3 className="project-title">
                    {proj.title}
                    {proj.subtitle && (
                      <span style={{ display: 'block', fontSize: '0.9rem', color: 'var(--color-text-secondary)', fontWeight: 400, marginTop: '0.25rem' }}>
                        {proj.subtitle}
                      </span>
                    )}
                  </h3>
                  <p className="project-desc">{proj.shortDesc}</p>
                </div>
                
                <div>
                  <div className="project-tech">
                    {proj.tech.slice(0, isFeatured ? 6 : 4).map((t) => (
                      <span key={t} className="tech-badge">{t}</span>
                    ))}
                    {proj.tech.length > (isFeatured ? 6 : 4) && (
                      <span className="tech-badge" style={{ background: 'rgba(0, 240, 255, 0.1)', color: 'var(--color-accent-cyan)' }}>
                        +{proj.tech.length - (isFeatured ? 6 : 4)}
                      </span>
                    )}
                  </div>
                  <div className="project-footer">
                    <span>View Project Details</span>
                    <span>→</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mini Projects */}
        <div className="project-mini-section">
          <span className="project-mini-title">Mini Projects:</span>
          <div className="project-mini-grid">
            {portfolioConfig.miniProjects.map((mini, idx) => (
              <div 
                key={idx} 
                className="mini-card glass-panel"
                style={{
                  background: 'rgba(11, 16, 38, 0.3)',
                  border: '1px solid rgba(255, 255, 255, 0.04)'
                }}
              >
                <h4>{mini.name}</h4>
                <span className="tech-badge" style={{ background: 'rgba(168, 85, 247, 0.1)', color: 'var(--color-accent-purple)', borderColor: 'rgba(168, 85, 247, 0.2)' }}>
                  {mini.tech}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Project Details Modal */}
      {selectedProject && (
        <div className="modal-overlay" onClick={() => setSelectedProject(null)}>
          <div 
            className="modal-content glass-panel" 
            onClick={(e) => e.stopPropagation()}
            style={{
              border: '1px solid rgba(0, 240, 255, 0.25)',
              boxShadow: '0 0 40px rgba(0, 240, 255, 0.15)'
            }}
          >
            <button className="modal-close" onClick={() => setSelectedProject(null)}>
              <X size={24} />
            </button>
            <span className="modal-label">{selectedProject.label}</span>
            <h3 className="modal-title">
              {selectedProject.title}
              {selectedProject.subtitle && (
                <span style={{ display: 'block', fontSize: '1.1rem', color: 'var(--color-text-secondary)', fontWeight: 400, marginTop: '0.35rem' }}>
                  {selectedProject.subtitle}
                </span>
              )}
            </h3>
            
            <p className="modal-desc">{selectedProject.longDesc}</p>
            
            <div className="modal-tech-list">
              {selectedProject.tech.map((t) => (
                <span key={t} className="tech-badge" style={{ padding: '0.4rem 0.8rem', fontSize: '0.75rem' }}>{t}</span>
              ))}
            </div>
            
            <div className="modal-actions">
              <a
                href={hasGithubLink(selectedProject.githubUrl) ? selectedProject.githubUrl : '#'}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
                id={`modal-git-${selectedProject.id}`}
                onClick={(e) => {
                  if (!hasGithubLink(selectedProject.githubUrl)) {
                    e.preventDefault();
                    alert("GitHub URL is not configured yet for this project in portfolioConfig.ts");
                  }
                }}
              >
                <Github size={18} />
                GitHub Repository
              </a>
              {hasLiveLink(selectedProject.liveUrl) && (
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                  id={`modal-demo-${selectedProject.id}`}
                >
                  <ExternalLink size={18} />
                  Live Demo
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
