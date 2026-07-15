import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageSquareCheck, ExternalLink } from 'lucide-react';

export default function Contact() {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;
    
    setLoading(true);
    // Simulate sending message
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setFormState({ name: '', email: '', message: '' });
      setTimeout(() => setSubmitted(false), 5000);
    }, 1500);
  };

  const contactDetails = [
    {
      title: 'Email Address',
      value: 'ranganayakir02@gmail.com',
      href: 'mailto:ranganayakir02@gmail.com',
      icon: Mail,
      color: '#8b5cf6'
    },
    {
      title: 'Phone Number',
      value: '+91 97874 59916',
      href: 'tel:9787459916',
      icon: Phone,
      color: '#06b6d4'
    },
    {
      title: 'Location',
      value: 'Gobichettipalayam, Erode, TN',
      href: '#',
      icon: MapPin,
      color: '#f43f5e'
    }
  ];

  return (
    <section id="contact" className="contact-section">
      <div className="content-wrapper">
        <h2 className="section-title reveal active">Get In Touch</h2>
        
        <div className="contact-grid">
          {/* Direct Details */}
          <div className="contact-info-column">
            <h3>Let's Collaborate</h3>
            <p className="contact-intro-text">
              I'm open to internship opportunities, collaborative projects, and queries about my development background. Reach out anytime!
            </p>
            
            <div className="contact-cards-list">
              {contactDetails.map((detail, idx) => {
                const Icon = detail.icon;
                return (
                  <a 
                    href={detail.href} 
                    key={idx} 
                    className="contact-detail-card glass-panel reveal active"
                    target={detail.href.startsWith('http') || detail.href.startsWith('mailto') || detail.href.startsWith('tel') ? "_blank" : "_self"}
                    rel="noopener noreferrer"
                  >
                    <div className="contact-icon-bubble" style={{ backgroundColor: `${detail.color}15`, color: detail.color }}>
                      <Icon size={20} />
                    </div>
                    <div className="contact-card-text">
                      <span className="contact-title">{detail.title}</span>
                      <span className="contact-value">{detail.value}</span>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Message Form */}
          <div className="contact-form-column glass-panel reveal active">
            <h3>Quick Message</h3>
            
            {submitted ? (
              <div className="form-success-banner">
                <MessageSquareCheck size={32} />
                <h4>Message Sent Successfully!</h4>
                <p>Thank you for reaching out. I will get back to you shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-group">
                  <label htmlFor="form-name">Name</label>
                  <input 
                    type="text" 
                    id="form-name" 
                    placeholder="John Doe" 
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    required 
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="form-email">Email Address</label>
                  <input 
                    type="email" 
                    id="form-email" 
                    placeholder="john@example.com" 
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    required 
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="form-message">Message</label>
                  <textarea 
                    id="form-message" 
                    rows="4" 
                    placeholder="Your message details here..." 
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    required
                  ></textarea>
                </div>
                
                <button type="submit" className="form-submit-btn" disabled={loading}>
                  {loading ? (
                    <span>Sending...</span>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send size={16} />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Footer info */}
        <footer className="portfolio-footer">
          <div className="footer-line"></div>
          <p>© {new Date().getFullYear()} Ranganayaki R. Built with React & Vanilla CSS.</p>
        </footer>
      </div>
    </section>
  );
}
