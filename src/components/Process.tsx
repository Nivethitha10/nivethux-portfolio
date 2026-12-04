import React from 'react';
import './Process.css';

interface Step {
  number: string;
  title: string;
  text: string;
}

const steps: Step[] = [
  {
    number: '01',
    title: 'Building for consistency',
    text: 'Extended an existing design system with Figma variables and tokens for colour, typography, spacing, radius and shadows.'
  },
  {
    number: '02',
    title: 'Designing for implementation',
    text: 'Worked with developers to translate scanning behaviour, validation rules and recovery states into functional warehouse experiences.'
  },
  {
    number: '03',
    title: 'Exploring through code',
    text: "Using AI-assisted development to turn design ideas into functional web experiences — including the portfolio you're exploring right now."
  }
];

export const Process: React.FC = () => {
  return (
    <section id="process" className="process-section">
      <div className="container">
        <div className="process-header">
          <span className="eyebrow">BEYOND THE INTERFACE</span>
          <h2 className="process-title">From design decisions to working products.</h2>
        </div>

        <div className="process-grid">
          {steps.map((step) => (
            <div key={step.number} className="process-card">
              <span className="process-step-number">{step.number}</span>
              <h3 className="process-step-title">{step.title}</h3>
              <p className="process-step-text">{step.text}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
