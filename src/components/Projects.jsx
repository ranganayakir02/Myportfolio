import React from 'react';
import { ExternalLink, Database, ShieldCheck, Accessibility, HelpCircle, Layers, Users, Zap } from 'lucide-react';

export default function Projects() {
  const projects = [
    {
      title: 'EDUACCESS',
      tech: ['React.js', 'Firebase', 'Role-Based Auth', 'Realtime DB'],
      category: 'Full Stack Development',
      desc: 'Developed EDUACCESS, a secure full-stack e-learning platform focusing on seamless synchronization and specialized learner accessibility.',
      bullets: [
        'Implemented teacher & student dashboards for assessments and content management.',
        'Designed role-based access control and CAPTCHA-based authentication.',
        'Engineered inclusive accessibility features specifically designed for specially abled learners.',
        'Created a scalable multi-device responsive architecture using React components.'
      ],
      icon: Layers,
      color: '#8b5cf6'
    },
    {
      title: 'EcoCivic Revamp',
      tech: ['HTML5', 'CSS3', 'JavaScript', 'Community Action'],
      category: 'Front End & Civic Project',
      desc: 'A platform designed to identify local community issues, analyze real-life civic challenges (e.g. road safety, cleanliness), and deploy action plans.',
      bullets: [
        'Developed interactive forms and mock tracking interfaces using HTML, CSS, and JS.',
        'Focused on building public awareness and community action engagement tools.',
        'Designed user-friendly workflows to facilitate simple civic reporting and team collaboration.'
      ],
      icon: Users,
      color: '#06b6d4'
    }
  ];

  return (
    <section id="projects" className="projects-section">
      <div className="content-wrapper">
        <h2 className="section-title reveal active">Projects</h2>
        
        <div className="projects-grid">
          {projects.map((project, index) => {
            const ProjectIcon = project.icon;
            return (
              <div key={index} className="project-card glass-panel reveal active">
                <div className="project-header">
                  <div className="project-icon-wrapper" style={{ backgroundColor: `${project.color}15`, color: project.color }}>
                    <ProjectIcon size={24} />
                  </div>
                  <div>
                    <span className="project-category">{project.category}</span>
                    <h3>{project.title}</h3>
                  </div>
                </div>

                <p className="project-desc">{project.desc}</p>

                <div className="project-tech-badges">
                  {project.tech.map((tag, tIdx) => (
                    <span key={tIdx} className="tech-badge">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="project-bullets">
                  <h4>Key Implementation Details:</h4>
                  <ul>
                    {project.bullets.map((bullet, bIdx) => (
                      <li key={bIdx}>
                        <Zap size={12} className="bullet-point-icon" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
