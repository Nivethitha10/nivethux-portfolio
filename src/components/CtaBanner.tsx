import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import './CtaBanner.css';

export const CtaBanner: React.FC = () => {
  return (
    <section id="contact" className="cta-section">
      <div className="container">
        <div className="cta-box">
          <span className="eyebrow">LET'S CONNECT</span>
          <h2 className="cta-title">
            Found a problem worth untangling?
          </h2>
          <span className="cta-subtitle">
            I'd love to work with people who are curious, thoughtful and interested in making complex things work better.
          </span>
          <a href="mailto:hello@nivethux.com" className="btn-cta-main">
            <span>Get in touch</span>
            <ArrowUpRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
};
