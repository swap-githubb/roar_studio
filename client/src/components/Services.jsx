import React from 'react';
import { Film, Users, Search, Share2, BarChart3, Code, Megaphone } from 'lucide-react';
import './Services.css';

const services = [
  {
    icon: Film,
    title: 'Content Creation',
    desc: 'Premium photo & video content that tells your brand story with cinematic quality and creative excellence.',
  },
  {
    icon: Users,
    title: 'UGC Videos',
    desc: 'Authentic user-generated content that builds trust and drives engagement with real voices and real stories.',
  },
  {
    icon: Search,
    title: 'SEO',
    desc: 'Strategic search engine optimization that puts your brand at the top and drives organic growth.',
  },
  {
    icon: Share2,
    title: 'Social Media Management',
    desc: 'End-to-end social media strategy, content planning, and community management across all platforms.',
  },
  {
    icon: BarChart3,
    title: 'Digital Marketing',
    desc: 'Data-driven campaigns across Meta, Google, and beyond that convert clicks into loyal customers.',
  },
  {
    icon: Code,
    title: 'Web Development',
    desc: 'Stunning, responsive websites and web applications built with cutting-edge technology and design.',
  },
  {
    icon: Megaphone,
    title: 'Political Campaigning',
    desc: 'Strategic political campaign management with precision targeting and narrative-driven digital outreach.',
  },
];

const Services = () => {
  return (
    <section id="services" className="services-section">
      <div className="services-header">
        <h2 className="gradient-text reveal">Our Services</h2>
        <p className="section-subtitle reveal" style={{ transitionDelay: '0.1s' }}>
          End-to-end digital solutions tailored for impact
        </p>
      </div>

      <div className="services-grid">
        {services.map((service, index) => {
          const Icon = service.icon;
          return (
            <div
              className="service-card reveal"
              key={index}
              style={{ transitionDelay: `${index * 0.08}s` }}
            >
              <div className="service-icon">
                <Icon size={26} />
              </div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-desc">{service.desc}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Services;
