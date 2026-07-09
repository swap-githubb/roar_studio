import React from 'react';
import { Video, TrendingUp, Share2, Megaphone, ArrowRight } from 'lucide-react';
import './WhatWeDo.css';

const services = [
  {
    icon: Video,
    title: 'Content Creation & Video Production',
    description:
      'High-retention videos, viral reels, and cinematic storytelling crafted by industry pros.',
  },
  {
    icon: TrendingUp,
    title: 'Digital Marketing & SEO',
    description:
      'Data-driven strategies, Meta/Google ads, and targeted campaigns that convert viewers into loyal customers.',
  },
  {
    icon: Share2,
    title: 'Social Media Management',
    description:
      'Total management of your social handles—boosting engagement, aesthetics, and community growth.',
  },
  {
    icon: Megaphone,
    title: 'Political Campaigns',
    description:
      'High-stakes, strategic, and narrative-driven campaign management for unmatched ground and digital impact.',
  },
];

const WhatWeDo = () => {
  return (
    <section className="whatwedo-section">
      <div className="whatwedo-header">
        <h2 className="gradient-text reveal">What We Do</h2>
        <p className="section-subtitle reveal">
          Comprehensive digital solutions that drive real results
        </p>
      </div>

      <div className="whatwedo-grid">
        {services.map((service, index) => {
          const Icon = service.icon;
          return (
            <div
              className="whatwedo-card reveal"
              key={index}
              style={{ transitionDelay: `${index * 0.1}s` }}
            >
              <div className="card-icon">
                <Icon size={28} />
              </div>
              <h3 className="card-title">{service.title}</h3>
              <p className="card-description">{service.description}</p>
              <span className="card-arrow" aria-hidden="true">
                <ArrowRight size={18} />
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default WhatWeDo;
