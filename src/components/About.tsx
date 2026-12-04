import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { routes } from '../routes';
import './About.css';

export const About: React.FC = () => {
  return (
    <section id="about" className="about-section">
      <div className="container">
        <div className="about-header">
          <span className="eyebrow">THE PERSON BEHIND THE PIXELS</span>
          <h2 className="about-title">Nivethitha</h2>
        </div>

        <div className="about-layout">
          <div className="about-photo-wrapper">
            <img 
              src="/assets/figma-about.png"
              alt="Nivethitha — Product Designer" 
              className="about-photo"
              loading="lazy"
            />
          </div>

          <div className="about-card">
            <p className="about-bio-text">
              My interest in design goes beyond interfaces. I'm fascinated by human behaviour, how people make decisions and how seemingly small design choices influence their experiences.
            </p>
            <p className="about-bio-text">
              Outside work, you'll often find me admiring architecture, capturing photographs or getting lost in a good story.
            </p>
            <p className="about-bio-text">
              I enjoy noticing the things that often go unnoticed.
            </p>
            <a href={routes.about} className="about-link">
              <span>A little more about me</span>
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
