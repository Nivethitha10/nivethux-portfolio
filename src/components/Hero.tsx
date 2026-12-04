import React from 'react';
import { ArrowDownRight } from 'lucide-react';
import { SpotlightAvatar } from './SpotlightAvatar';
import './Hero.css';

export const Hero: React.FC = () => {
  return (
    <section id="home" className="hero-section">
      <div className="container">
        <div className="hero-layout">
          {/* Left Column */}
          <div className="hero-content">
            <span className="eyebrow hero-eyebrow">
              PRODUCT DESIGNER · 5 YEARS OF EXPERIENCE
            </span>
            <h1 className="hero-title">
              Untangling complex systems, one interaction at a time.
            </h1>
            <p className="hero-description">
              I’m Nivethitha, a <strong>Product Designer</strong> working across enterprise platforms, operational workflows and applications built for real-world constraints.
            </p>
            <p className="hero-description">
              I design not just what users see, but how products behave, respond and recover.
            </p>
            <a href="#work" className="hero-cta">
              <span>Explore my work</span>
              <span className="hero-cta-arrow">
                <ArrowDownRight size={18} />
              </span>
            </a>
          </div>

          {/* Right Column: interactive spotlight avatar */}
          <div className="hero-visual">
            <div className="hero-avatar-wrapper">
              <SpotlightAvatar />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
