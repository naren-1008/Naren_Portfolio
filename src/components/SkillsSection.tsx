import React from 'react';
import { portfolioConfig } from '../portfolioConfig';
import { AiToolsOrbital } from './AiToolsOrbital';
import { Brain, Cpu, Database, Code, Terminal, Settings } from 'lucide-react';

export const SkillsSection: React.FC = () => {
  const { skills } = portfolioConfig;

  const categories = [
    { key: 'aiGenAi', title: 'AI / Generative AI', icon: <Brain size={16} /> },
    { key: 'aiFrameworks', title: 'AI Frameworks & Tech', icon: <Cpu size={16} /> },
    { key: 'development', title: 'Development Stack', icon: <Code size={16} /> },
    { key: 'databases', title: 'Databases', icon: <Database size={16} /> },
    { key: 'programming', title: 'Programming', icon: <Terminal size={16} /> },
    { key: 'tools', title: 'Tools & Practices', icon: <Settings size={16} /> },
  ];

  return (
    <section 
      id="skills" 
      className="scroll-section"
      style={{
        background: 'radial-gradient(circle at 10% 20%, rgba(168, 85, 247, 0.08) 0%, transparent 40%), radial-gradient(circle at 90% 80%, rgba(0, 240, 255, 0.08) 0%, transparent 40%)'
      }}
    >
      <div className="section-header">
        <h2 className="section-title text-gradient-cyan-purple">
          MY AI ENGINEER TOOLKIT
        </h2>
        <p className="section-subtitle">
          Technologies and AI tools I use to build intelligent applications.
        </p>
      </div>

      <div className="skills-layout">
        {/* Left Side: Skills categories */}
        <div className="skills-left">
          {categories.map((cat) => {
            const skillList = skills[cat.key as keyof typeof skills] || [];
            return (
              <div key={cat.key} className="skills-category">
                <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  {cat.icon}
                  {cat.title}
                </h3>
                <div className="skills-grid">
                  {skillList.map((skill) => (
                    <div 
                      key={skill.name} 
                      className="skill-card glass-panel"
                    >
                      {skill.name}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Side: Orbital 3D canvas/HTML visualizer */}
        <AiToolsOrbital />
      </div>
    </section>
  );
};
