import React, { useState } from 'react';
import { portfolioConfig } from '../portfolioConfig';
import { X, ChevronLeft, ChevronRight, Award, Shield } from 'lucide-react';

export const ClubSection: React.FC = () => {
  const [activePhotoIdx, setActivePhotoIdx] = useState<number | null>(null);

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activePhotoIdx === null) return;
    setActivePhotoIdx(prev => 
      prev !== null ? (prev === 0 ? portfolioConfig.clubPhotos.length - 1 : prev - 1) : null
    );
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activePhotoIdx === null) return;
    setActivePhotoIdx(prev => 
      prev !== null ? (prev === portfolioConfig.clubPhotos.length - 1 ? 0 : prev + 1) : null
    );
  };

  return (
    <section 
      id="clubs" 
      className="scroll-section"
      style={{
        background: 'radial-gradient(circle at 10% 80%, rgba(168, 85, 247, 0.08) 0%, transparent 40%), radial-gradient(circle at 90% 20%, rgba(47, 102, 255, 0.08) 0%, transparent 40%)'
      }}
    >
      <div className="section-header">
        <h2 className="section-title text-gradient-cyan-purple">BEYOND CODE</h2>
        <p className="section-subtitle">Leadership • Events • Innovation • Community</p>
      </div>

      <div className="clubs-layout">
        {/* Left Side: Club Activities Details */}
        <div className="clubs-left">
          {portfolioConfig.clubs.map((club, idx) => (
            <div key={idx} className="club-activity-card glass-panel glow-on-hover">
              <div className="club-role" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                {idx === 0 ? <Shield size={14} /> : <Award size={14} />}
                {club.role}
              </div>
              <h3 className="club-name">{club.name}</h3>
              <p className="club-desc">{club.desc}</p>
            </div>
          ))}
        </div>

        {/* Right Side: 3D Photo Gallery Wall */}
        <div className="clubs-right">
          <span className="gallery-title">Club Photo Gallery (Interactive Wall)</span>
          <div className="gallery-3d-wall">
            {portfolioConfig.clubPhotos.map((photo, idx) => (
              <div 
                key={idx} 
                className="gallery-card"
                onClick={() => setActivePhotoIdx(idx)}
              >
                <img 
                  src={photo.path} 
                  alt={photo.caption} 
                  onError={(e) => {
                    // Standard premium unsplash developer placeholders
                    const placeholders = [
                      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?fit=crop&w=400&h=300",
                      "https://images.unsplash.com/photo-1511578314322-379afb476865?fit=crop&w=400&h=300",
                      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?fit=crop&w=400&h=300",
                      "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?fit=crop&w=400&h=300",
                      "https://images.unsplash.com/photo-1515187029135-18ee286d815b?fit=crop&w=400&h=300"
                    ];
                    (e.target as HTMLImageElement).src = placeholders[idx % placeholders.length];
                  }}
                />
                <div className="gallery-caption">
                  <div style={{ fontWeight: 'bold' }}>{photo.club}</div>
                  <div>{photo.caption}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox / Slideshow Viewer */}
      {activePhotoIdx !== null && (
        <div className="lightbox-overlay" onClick={() => setActivePhotoIdx(null)}>
          <button className="lightbox-close" onClick={() => setActivePhotoIdx(null)}>
            <X size={32} />
          </button>
          
          <button className="lightbox-nav" style={{ position: 'absolute', left: '2rem', background: 'none', border: 'none', color: 'white', cursor: 'pointer' }} onClick={handlePrev}>
            <ChevronLeft size={48} />
          </button>

          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <img 
              src={portfolioConfig.clubPhotos[activePhotoIdx].path} 
              alt={portfolioConfig.clubPhotos[activePhotoIdx].caption} 
              onError={(e) => {
                const placeholders = [
                  "https://images.unsplash.com/photo-1540575467063-178a50c2df87?fit=crop&w=800&h=600",
                  "https://images.unsplash.com/photo-1511578314322-379afb476865?fit=crop&w=800&h=600",
                  "https://images.unsplash.com/photo-1522071820081-009f0129c71c?fit=crop&w=800&h=600",
                  "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?fit=crop&w=800&h=600",
                  "https://images.unsplash.com/photo-1515187029135-18ee286d815b?fit=crop&w=800&h=600"
                ];
                (e.target as HTMLImageElement).src = placeholders[activePhotoIdx % placeholders.length];
              }}
            />
          </div>

          <button className="lightbox-nav" style={{ position: 'absolute', right: '2rem', background: 'none', border: 'none', color: 'white', cursor: 'pointer' }} onClick={handleNext}>
            <ChevronRight size={48} />
          </button>

          <div className="lightbox-caption">
            <span style={{ color: 'var(--color-accent-cyan)', fontWeight: 'bold' }}>
              [{portfolioConfig.clubPhotos[activePhotoIdx].club}]
            </span>{' '}
            {portfolioConfig.clubPhotos[activePhotoIdx].caption}
          </div>
        </div>
      )}
    </section>
  );
};
