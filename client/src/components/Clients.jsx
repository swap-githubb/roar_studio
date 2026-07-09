import React from 'react';
import './Clients.css';

const CLIENTS = [
  {
    name: 'Medanta Hospital',
    logo: '/clients/medanta.png',
  },
  {
    name: 'Jan Suraaj (Political Party)',
    logo: '/clients/jansuraaj.jpeg',
  },
  {
    name: 'PPPS Education Group',
    logo: '/clients/ppps.jpeg',
  },
  // Duplicating for the infinite marquee effect
  {
    name: 'Medanta Hospital',
    logo: '/clients/medanta.png',
  },
  {
    name: 'Jan Suraaj (Political Party)',
    logo: '/clients/jansuraaj.jpeg',
  },
  {
    name: 'PPPS Education Group',
    logo: '/clients/ppps.jpeg',
  }
];

const Clients = () => {
  return (
    <section id="clients" className="clients-section section-padding">
      <div className="container">
        <div className="clients-header reveal">
          <span className="clients-label">Trusted By</span>
          <h2 className="section-title">
            Our <span className="gradient-text">Clients</span>
          </h2>
          <p className="section-subtitle">
            We've partnered with industry leaders, political movements, and top institutions to deliver massive impact.
          </p>
        </div>

        <div className="clients-marquee-container reveal active" style={{ transitionDelay: '0.2s' }}>
          <div className="clients-marquee">
            {CLIENTS.map((client, index) => (
              <div className="client-card" key={index}>
                <div className="client-logo-wrapper">
                  <img src={client.logo} alt={`${client.name} logo`} className="client-logo" />
                </div>
                <h4 className="client-name">{client.name}</h4>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Clients;
