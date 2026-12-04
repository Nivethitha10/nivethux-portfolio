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
              I'm Nivethitha. I design enterprise platforms, warehouse handhelds and field apps, where connectivity drops, scans fail and interfaces have to work in two languages.
            </p>
            <a href="#work" className="hero-cta">
              <span>View my work</span>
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
