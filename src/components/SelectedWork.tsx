import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { routes } from '../routes';
import './SelectedWork.css';

interface Project {
  id: string;
  image: string;
  tags: string;
  number: string;
  title: string;
  description: string;
  link: string;
}

const projects: Project[] = [
  {
    id: 'inventory',
    image: '/assets/project-warehouse.png',
    tags: 'Manufacturing · Handheld application',
    number: '01',
    title: 'Warehouse Operations & Material Movement',
    description: 'Designing scan-first workflows for warehouse operators, with a focus on validation, error recovery and consistent interactions across Zebra handheld devices.',
    link: routes.warehouseOperations
  },
  {
    id: 'financial',
    image: '/assets/project-banking.png',
    tags: 'Fintech · Enterprise platform',
    number: '02',
    title: 'Enterprise Banking Platform',
    description: 'Structuring complex financial information into role-specific dashboards, supported by shared interface patterns across English and Arabic experiences.',
    link: routes.enterpriseBanking
  },
  {
    id: 'strip-test',
    image: '/assets/project-strip-test.png',
    tags: 'AgTech · Mobile application',
    number: '03',
    title: 'Strip Test',
    description: 'Guiding agricultural field agents through location verification, sample collection and reporting while accounting for unreliable connectivity.',
    link: routes.agtechStripTest
  }
];

export const SelectedWork: React.FC = () => {
  return (
    <section id="work" className="selected-work-section">
      <div className="container">
        <div className="selected-work-header">
          <div className="selected-work-header-left">
            <span className="eyebrow">SELECTED WORK</span>
            <h2 className="selected-work-title">Following the thread.</h2>
            <p>From warehouse floors to banking platforms and agricultural fields — a selection of the problems I've worked on.</p>
          </div>
          <a href={routes.work} className="btn-explore-all">
            <span>See more</span>
            <ArrowUpRight size={16} />
          </a>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <a key={project.id} href={project.link} className="project-card">
              <div className="project-image-wrapper">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="project-thumbnail"
                  loading="lazy"
                />
              </div>
              <div className="project-card-content">
                <div className="project-meta">
                  <span className="project-tags">{project.tags}</span>
                  <span className="project-number">{project.number}</span>
                </div>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <span className="project-card-cta">
                  View case study
                  <ArrowUpRight size={16} aria-hidden="true" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
