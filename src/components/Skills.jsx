import React from 'react';
import { Code, Box, Heart, Database, Layout, TrendingUp, BarChart3, Edit, Cpu } from 'lucide-react';

export default function Skills() {
  const skillCategories = [
    {
      title: 'Technical Skills',
      icon: Code,
      color: '#8b5cf6',
      items: [
        { name: 'Python', icon: Cpu },
        { name: 'HTML5 & CSS3', icon: Layout },
        { name: 'SQL Basics', icon: Database }
      ]
    },
    {
      title: 'Tools & Utilities',
      icon: Box,
      color: '#06b6d4',
      items: [
        { name: 'Power BI', icon: BarChart3 },
        { name: 'Microsoft Excel', icon: BarChart3 },
        { name: 'VS Code', icon: Edit }
      ]
    },
    {
      title: 'Areas of Interest',
      icon: Heart,
      color: '#f43f5e',
      items: [
        { name: 'Web Development', icon: Layout },
        { name: 'Digital Marketing', icon: TrendingUp }
      ]
    }
  ];

  return (
    <section id="skills" className="skills-section">
      <div className="content-wrapper">
        <h2 className="section-title reveal active">Skills & Focus</h2>
        
        <div className="skills-grid">
          {skillCategories.map((category, idx) => {
            const CategoryIcon = category.icon;
            return (
              <div key={idx} className="skills-category-card glass-panel reveal active">
                <div className="category-header">
                  <div className="category-icon-wrapper" style={{ backgroundColor: `${category.color}15`, color: category.color }}>
                    <CategoryIcon size={24} />
                  </div>
                  <h3>{category.title}</h3>
                </div>
                
                <div className="skills-list">
                  {category.items.map((skill, sIdx) => {
                    const SkillIcon = skill.icon;
                    return (
                      <div key={sIdx} className="skill-item-card">
                        <div className="skill-icon-bubble">
                          <SkillIcon size={18} />
                        </div>
                        <span className="skill-name">{skill.name}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
