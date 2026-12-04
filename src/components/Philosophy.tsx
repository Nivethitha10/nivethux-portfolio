import React from 'react';
import { Code2, Network, Workflow } from 'lucide-react';
import { routes } from '../routes';
import './Philosophy.css';

interface Principle {
  id: string;
  icon: React.ReactNode;
  title: string;
  text: string;
  link: string;
  linkLabel: string;
}

const principles: Principle[] = [
  {
    id: 'workflows',
    icon: <Workflow size={20} aria-hidden="true" />,
    title: "A successful scan isn't always a valid operation.",
    text: 'Recognizing a barcode is only the first step. I designed validation states that distinguish successful scans from valid operations and guide users when something goes wrong.',
    link: routes.warehouseOperations,
    linkLabel: 'Explore warehouse workflows'
  },
  {
    id: 'systems',
    icon: <Network size={20} aria-hidden="true" />,
    title: 'Different roles. Different languages. One system.',
    text: 'Rather than treating each banking dashboard as an isolated experience, I worked with shared interface patterns that accommodate different operational needs and reading directions.',
    link: routes.enterpriseBanking,
    linkLabel: 'Explore banking architecture'
  },
  {
    id: 'ai',
    icon: <Code2 size={20} aria-hidden="true" />,
    title: "Losing connectivity shouldn't mean losing progress.",
    text: 'I designed field-testing states that account for interrupted connectivity, helping users understand what has been saved and what still needs to sync.',
    link: routes.agtechStripTest,
    linkLabel: 'Explore field-testing workflows'
  }
];

export const Philosophy: React.FC = () => {
  return (
    <section id="philosophy" className="philosophy-section">
      <div className="container">
        <div className="philosophy-header">
          <span className="eyebrow">THINKING THROUGH DESIGN</span>
          <h2 className="philosophy-title">The decisions behind the interface.</h2>
          <p className="philosophy-subtitle">
            A closer look at the reasoning behind some of my work.
          </p>
        </div>

        <div className="philosophy-grid">
          {principles.map((principle) => (
            <div key={principle.id} className="philosophy-card">
              <div className="philosophy-icon-badge">
                {principle.icon}
              </div>
              <div className="philosophy-copy">
                <h3 className="philosophy-card-title">{principle.title}</h3>
                <p className="philosophy-card-text">{principle.text}</p>
                <div className="philosophy-tags">
                  <a href={principle.link} className="philosophy-tag">{principle.linkLabel} ↗</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
