import React from 'react';
import { Heart, Compass, Shield, Award, CheckCircle } from 'lucide-react';

export default function About() {
  const languages = [
    { name: 'Tamil', skills: 'Read, Write, Speak', percentage: 100 },
    { name: 'English', skills: 'Read, Write, Speak', percentage: 90 },
  ];

  const hobbies = [
    { title: 'Crafts and Arts', desc: 'Creative handcrafts & sketch work', icon: Heart, color: '#f43f5e' },
    { title: 'Gardening', desc: 'Nurturing plants & outdoor landscape', icon: Compass, color: '#10b981' },
    { title: 'National Cadet Corps (NCC)', desc: 'NCC cadet, discipline & team leadership', icon: Shield, color: '#3b82f6' }
  ];

  const personalSkills = ['Adaptability', 'Self Motivation', 'Work Ethic', 'Integrity'];

  return (
    <section id="about" className="about-section">
      <div className="content-wrapper">
        <h2 className="section-title reveal active">About Me</h2>

        <div className="about-grid">
          {/* Main Info */}
          <div className="about-info-panel glass-panel reveal active">
            <h3>Who I Am</h3>
            <p>
              I Completed my Under Graduate in the domain Computer Science and Business Systems  at Bannari Amman Institute of Technology. I combine software engineering principles with business insights to build user-friendly, high-performance web applications.
            </p>
            <p>
              Highly motivated and passionate, I am driven by a relentless pursuit of knowledge and skill enhancement. I commit to excellence with a strong work ethic, resilience, and determination. I thrive in challenging environments where I can apply technical skills to solve real-world problems.
            </p>

            <div className="personal-skills-container">
              <h4>Core Strengths</h4>
              <div className="skills-pill-grid">
                {personalSkills.map((skill, index) => (
                  <span key={index} className="skill-pill">
                    <CheckCircle size={14} className="pill-icon" />
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Languages & Hobbies Panels */}
          <div className="about-stats-panel">
            {/* Language card */}
            <div className="lang-card glass-panel reveal active">
              <h3>Language Proficiency</h3>
              <div className="lang-list">
                {languages.map((lang, index) => (
                  <div key={index} className="lang-item">
                    <div className="lang-info">
                      <span className="lang-name">{lang.name}</span>
                      <span className="lang-skills">{lang.skills}</span>
                    </div>
                    <div className="lang-bar-container">
                      <div
                        className="lang-bar-fill"
                        style={{ width: `${lang.percentage}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Hobbies / Extra activities */}
            <div className="hobbies-card glass-panel reveal active">
              <h3>Activities & Hobbies</h3>
              <div className="hobbies-list">
                {hobbies.map((hobby, index) => {
                  const Icon = hobby.icon;
                  return (
                    <div key={index} className="hobby-item">
                      <div className="hobby-icon-wrapper" style={{ backgroundColor: `${hobby.color}15`, color: hobby.color }}>
                        <Icon size={20} />
                      </div>
                      <div className="hobby-info">
                        <span className="hobby-title">{hobby.title}</span>
                        <span className="hobby-desc">{hobby.desc}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
