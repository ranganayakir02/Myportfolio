import React from 'react';
import { ArrowRight, Mail, Sparkles } from 'lucide-react';

export default function Hero() {
  const [displayedText, setDisplayedText] = React.useState('');
  const fullText = 'Zoho Mail Admin';

  React.useEffect(() => {
    let index = 0;
    setDisplayedText('');
    const intervalId = setInterval(() => {
      setDisplayedText(fullText.slice(0, index + 1));
      index++;
      if (index >= fullText.length) {
        clearInterval(intervalId);
      }
    }, 150);
    return () => clearInterval(intervalId);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="home" className="hero-section">
      {/* Background Floaters */}
      <div className="ambient-blob blob-1"></div>
      <div className="ambient-blob blob-2"></div>
      <div className="ambient-blob blob-3"></div>

      <div className="content-wrapper hero-container">
        <div className="hero-content animate-fade-in">
          <div className="badge-wrapper">
            <span className="badge">
              <Sparkles size={14} className="badge-icon" />
              Available for Internships & Projects
            </span>
          </div>

          <h1 className="hero-title">
            <span className="greeting">Hi, I am</span>
            <span className="name gradient-text">Ranganayaki R</span>
          </h1>

          <h2 className="hero-subtitle">
            {displayedText}
            <span className="cursor-blink">|</span>
          </h2>



          <div className="hero-ctas">
            <button
              className="cta-btn primary-cta"
              onClick={() => scrollToSection('projects')}
            >
              <span>Explore My Work</span>
              <ArrowRight size={16} />
            </button>
            <button
              className="cta-btn secondary-cta"
              onClick={() => scrollToSection('contact')}
            >
              <Mail size={16} />
              <span>Contact Me</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
