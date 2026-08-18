import React, { useState, useEffect, useRef } from 'react';
import { portfolioConfig } from '../portfolioConfig';

export const HeroCircular3D: React.FC = () => {
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    
    // Calculate normalized coordinate from center (-1 to 1)
    const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    
    setCoords({ x, y });
  };

  const handleMouseLeave = () => {
    setCoords({ x: 0, y: 0 });
  };

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    
    window.addEventListener('mousemove', handleMouseMove);
    el.addEventListener('mouseleave', handleMouseLeave);
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      el.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  // Calculate CSS transform strings based on mouse positions
  const tiltStyle = {
    transform: `perspective(1000px) rotateX(${coords.y * -15}deg) rotateY(${coords.x * 15}deg) scale(1.02)`,
    transition: coords.x === 0 && coords.y === 0 ? 'transform 0.8s ease' : 'none'
  };

  const particleStyle1 = {
    transform: `translate3d(${coords.x * 20}px, ${coords.y * 20}px, 30px)`,
    transition: coords.x === 0 && coords.y === 0 ? 'transform 0.8s ease' : 'none'
  };

  const particleStyle2 = {
    transform: `translate3d(${coords.x * -25}px, ${coords.y * -25}px, 50px)`,
    transition: coords.x === 0 && coords.y === 0 ? 'transform 0.8s ease' : 'none'
  };

  const photoFrameStyle = {
    transform: `translate3d(${coords.x * 5}px, ${coords.y * 5}px, 10px)`,
    transition: coords.x === 0 && coords.y === 0 ? 'transform 0.8s ease' : 'none'
  };

  return (
    <div 
      ref={containerRef} 
      className="photo-frame-container"
      style={tiltStyle}
    >
      {/* Dynamic 3D Floating Particles */}
      <div 
        className="absolute"
        style={{
          ...particleStyle1,
          position: 'absolute',
          top: '15%',
          left: '10%',
          width: '12px',
          height: '12px',
          borderRadius: '50%',
          background: 'var(--color-accent-cyan)',
          boxShadow: '0 0 10px var(--color-accent-cyan)',
          zIndex: 25,
          pointerEvents: 'none'
        }}
      />
      <div 
        className="absolute"
        style={{
          ...particleStyle2,
          position: 'absolute',
          bottom: '20%',
          right: '12%',
          width: '18px',
          height: '18px',
          borderRadius: '50%',
          background: 'var(--color-accent-purple)',
          boxShadow: '0 0 15px var(--color-accent-purple)',
          zIndex: 25,
          pointerEvents: 'none'
        }}
      />
      <div 
        className="absolute"
        style={{
          ...particleStyle1,
          position: 'absolute',
          top: '70%',
          left: '5%',
          fontFamily: 'monospace',
          fontSize: '0.65rem',
          color: 'var(--color-accent-blue)',
          opacity: 0.6,
          zIndex: 25,
          pointerEvents: 'none',
          letterSpacing: '1px'
        }}
      >
        {"{ AI: true }"}
      </div>

      {/* Profile Photo */}
      <div 
        className="photo-frame-card"
        style={photoFrameStyle}
      >
        <img 
          src={portfolioConfig.profileImage} 
          alt={portfolioConfig.name}
          onError={(e) => {
            // Fallback if image doesn't exist yet
            (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?fit=crop&w=400&h=400";
          }}
        />
      </div>

      {/* Concentric Holographic 3D Rings */}
      <div className="hologram-ring hologram-ring-1" />
      <div className="hologram-ring hologram-ring-2" />
      <div className="hologram-ring hologram-ring-3" />
    </div>
  );
};
