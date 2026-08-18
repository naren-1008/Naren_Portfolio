import React, { useState, useEffect } from 'react';
import { portfolioConfig } from '../portfolioConfig';

interface Tool {
  name: string;
  desc: string;
  category: string;
}

export const AiToolsOrbital: React.FC = () => {
  const [hoveredTool, setHoveredTool] = useState<Tool | null>(null);
  const [rotationAngle, setRotationAngle] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Slow continuous orbital rotation
  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setRotationAngle((prev) => (prev + 0.2) % 360);
    }, 30);

    return () => clearInterval(interval);
  }, [isPaused]);

  const tools = portfolioConfig.aiTools;
  
  // Distribute tools across 2 orbits
  // Orbit 1: Inner (3 tools)
  const innerTools = tools.slice(0, 3);
  // Orbit 2: Outer (5 tools)
  const outerTools = tools.slice(3);

  const getCoordinates = (index: number, total: number, radius: number, angleOffset: number) => {
    const angle = ((index / total) * 360 + angleOffset) * (Math.PI / 180);
    const x = radius * Math.cos(angle);
    const y = radius * Math.sin(angle);
    return { x, y };
  };

  return (
    <div className="skills-right">
      <h4 className="gallery-title" style={{ marginBottom: '1.5rem', letterSpacing: '0.15em' }}>
        AI Tools I Use & Explore
      </h4>
      
      <div className="orbital-container">
        {/* Central Core */}
        <div className="orbital-center">
          AI
        </div>

        {/* Orbit 1 (Inner Path) */}
        <div className="orbital-path orbital-path-1" />
        {innerTools.map((tool, index) => {
          // Inner radius = 100px. angleOffset uses rotationAngle
          const { x, y } = getCoordinates(index, innerTools.length, 100, rotationAngle);
          const isSelected = hoveredTool?.name === tool.name;

          return (
            <div
              key={tool.name}
              className="orbital-node glass-panel"
              style={{
                left: `calc(50% + ${x}px - 24px)`,
                top: `calc(50% + ${y}px - 24px)`,
                borderColor: isSelected ? 'var(--color-accent-cyan)' : 'var(--glass-border)',
                boxShadow: isSelected ? '0 0 20px var(--color-accent-cyan)' : 'none',
                transform: isSelected ? 'scale(1.25) translateZ(20px)' : 'scale(1)',
                background: isSelected ? 'rgba(0, 240, 255, 0.15)' : 'var(--glass-bg)',
              }}
              onMouseEnter={() => {
                setHoveredTool(tool);
                setIsPaused(true);
              }}
              onMouseLeave={() => {
                setHoveredTool(null);
                setIsPaused(false);
              }}
            >
              <span style={{ fontSize: '0.75rem', fontWeight: 'bold', fontFamily: 'var(--font-accent)' }}>
                {tool.name.slice(0, 2).toUpperCase()}
              </span>
            </div>
          );
        })}

        {/* Orbit 2 (Outer Path) */}
        <div className="orbital-path orbital-path-2" />
        {outerTools.map((tool, index) => {
          // Outer radius = 170px. angleOffset uses negative rotationAngle for counter-spin
          const { x, y } = getCoordinates(index, outerTools.length, 170, -rotationAngle * 0.7);
          const isSelected = hoveredTool?.name === tool.name;

          return (
            <div
              key={tool.name}
              className="orbital-node glass-panel"
              style={{
                left: `calc(50% + ${x}px - 24px)`,
                top: `calc(50% + ${y}px - 24px)`,
                borderColor: isSelected ? 'var(--color-accent-purple)' : 'var(--glass-border)',
                boxShadow: isSelected ? '0 0 20px var(--color-accent-purple)' : 'none',
                transform: isSelected ? 'scale(1.25) translateZ(20px)' : 'scale(1)',
                background: isSelected ? 'rgba(168, 85, 247, 0.15)' : 'var(--glass-bg)',
              }}
              onMouseEnter={() => {
                setHoveredTool(tool);
                setIsPaused(true);
              }}
              onMouseLeave={() => {
                setHoveredTool(null);
                setIsPaused(false);
              }}
            >
              <span style={{ fontSize: '0.75rem', fontWeight: 'bold', fontFamily: 'var(--font-accent)' }}>
                {tool.name.slice(0, 2).toUpperCase()}
              </span>
            </div>
          );
        })}
      </div>

      {/* Interactive Tool Details Tooltip */}
      <div 
        className="orbital-tooltip glass-panel animate-pulse-slow"
        style={{
          border: hoveredTool ? '1px solid rgba(0, 240, 255, 0.2)' : '1px solid var(--glass-border)',
          background: hoveredTool ? 'rgba(11, 16, 38, 0.8)' : 'rgba(11, 16, 38, 0.4)',
        }}
      >
        {hoveredTool ? (
          <>
            <h4>{hoveredTool.name}</h4>
            <p>{hoveredTool.desc}</p>
            <span style={{ fontSize: '0.65rem', color: 'var(--color-text-dark)', marginTop: '0.25rem', display: 'block', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              Category: {hoveredTool.category}
            </span>
          </>
        ) : (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: 'var(--color-text-dark)', fontSize: '0.8rem', fontStyle: 'italic' }}>
            Hover over any satellite node to explore the AI stack...
          </div>
        )}
      </div>
    </div>
  );
};
