import React from 'react';
import { Award, Globe, Target } from 'lucide-react';
import './WhyChooseUs.css';

const features = [
  {
    icon: Award,
    number: '8+',
    title: '8+ Years of Legacy',
    text: 'Powered by the trust and expertise of Lionsking Studio Pvt Ltd.',
  },
  {
    icon: Globe,
    number: '360°',
    title: '360° Media Ecosystem',
    text: 'Content, Digital marketing, website development, and strategy—all integrated under one roof.',
  },
  {
    icon: Target,
    number: '100%',
    title: 'Result-Oriented Approach',
    text: "We don't just chase vanity metrics; we deliver real, measurable ROI.",
  },
];

const WhyChooseUs = () => {
  const handleCTA = (e) => {
    e.preventDefault();
    const contact = document.getElementById('contact');
    if (contact) {
      contact.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="whychoose-section">
      <div className="whychoose-header">
        <h2 className="gradient-text reveal">Why Choose Us?</h2>
      </div>

      <div className="whychoose-grid">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <div
              className="whychoose-item reveal"
              key={index}
              style={{ transitionDelay: `${index * 0.15}s` }}
            >
              <div className="whychoose-icon">
                <Icon size={36} />
              </div>
              <div className="whychoose-number">{feature.number}</div>
              <h3 className="whychoose-title">{feature.title}</h3>
              <p className="whychoose-text">{feature.text}</p>
            </div>
          );
        })}
      </div>

      <div className="whychoose-cta reveal" style={{ transitionDelay: '0.45s' }}>
        <a href="#contact" className="btn-primary" onClick={handleCTA}>
          Get a Free Consultation
        </a>
      </div>
    </section>
  );
};

export default WhyChooseUs;
