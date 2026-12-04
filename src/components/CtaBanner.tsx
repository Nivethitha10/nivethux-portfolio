import React from 'react';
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
            If you're working on something complex, I'd like to hear about it.
          </span>
          <a href="mailto:hello@nivethux.com" className="btn-cta-main">
            <span>Tell me about it</span>
          </a>
        </div>
      </div>
    </section>
  );
};
