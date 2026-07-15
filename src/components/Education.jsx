import React from 'react';
import { Calendar, GraduationCap, Award, BookOpen } from 'lucide-react';

export default function Education() {
  const timelineData = [
    {
      institution: 'Bannari Amman Institute of Technology',
      period: '2022 - 2026',
      degree: 'Computer Science and Business Systems',
      details: 'Focusing on database architectures, algorithms, software engineering, and business intelligence systems. Maintaining a strong academic stand.',
      metric: 'CGPA: 7.8 (Upto 7th Semester)',
      icon: GraduationCap,
      color: '#8b5cf6'
    },
    {
      institution: 'Government Higher Secondary School',
      period: '2021 - 2022',
      degree: 'Higher Secondary Education (HSC)',
      details: 'Completed senior school education with focus on science and mathematics.',
      metric: 'Percentage: 85%',
      icon: BookOpen,
      color: '#06b6d4'
    },
    {
      institution: 'Government Higher Secondary School',
      period: '2019 - 2020',
      degree: 'Secondary School Education (SSLC)',
      details: 'Completed foundational secondary education.',
      metric: 'Percentage: 83.4%',
      icon: Award,
      color: '#f43f5e'
    }
  ];

  return (
    <section id="education" className="education-section">
      <div className="content-wrapper">
        <h2 className="section-title reveal active">Education Timeline</h2>
        
        <div className="timeline-container">
          <div className="timeline-line"></div>
          
          {timelineData.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="timeline-item reveal active">
                <div className="timeline-dot" style={{ borderColor: item.color }}>
                  <Icon size={16} style={{ color: item.color }} />
                </div>
                
                <div className="timeline-content-wrapper">
                  <div className="timeline-card glass-panel">
                    <div className="timeline-header">
                      <div className="timeline-title-group">
                        <span className="timeline-period">
                          <Calendar size={12} />
                          {item.period}
                        </span>
                        <h3>{item.institution}</h3>
                      </div>
                      <span className="timeline-metric" style={{ backgroundColor: `${item.color}15`, color: item.color }}>
                        {item.metric}
                      </span>
                    </div>
                    
                    <h4 className="timeline-degree">{item.degree}</h4>
                    <p className="timeline-details">{item.details}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
