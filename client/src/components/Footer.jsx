import React from 'react';
import { ArrowUp, Mail, Phone } from 'lucide-react';
import { FaFacebook, FaInstagram, FaLinkedinIn, FaTwitter } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollTo = (id) => (e) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Grid */}
        <div className="footer-grid">
          {/* Column 1 — Brand */}
          <div className="footer-brand">
            <div className="footer-logo">
              <span className="logo-roar gradient-text">ROAR</span>{' '}
              <span className="logo-digital">DIGITAL CO.</span>
            </div>
            <p>
              Amplifying your brand's voice in the digital world. Premium
              marketing solutions backed by 8+ years of media expertise.
            </p>
            <div className="footer-social">
              <a href="#" aria-label="Facebook"><FaFacebook size={16} /></a>
              <a href="#" aria-label="Instagram"><FaInstagram size={16} /></a>
              <a href="#" aria-label="LinkedIn"><FaLinkedinIn size={16} /></a>
              <a href="#" aria-label="Twitter / X"><FaTwitter size={16} /></a>
            </div>
          </div>

          {/* Column 2 — Quick Links */}
          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#hero" onClick={scrollTo('hero')}>Home</a></li>
              <li><a href="#about" onClick={scrollTo('about')}>About</a></li>
              <li><a href="#services" onClick={scrollTo('services')}>Services</a></li>
              <li><a href="#contact" onClick={scrollTo('contact')}>Contact</a></li>
            </ul>
          </div>

          {/* Column 3 — Services */}
          <div className="footer-col">
            <h4>Services</h4>
            <ul>
              <li><a href="#services" onClick={scrollTo('services')}>Content Creation</a></li>
              <li><a href="#services" onClick={scrollTo('services')}>Digital Marketing</a></li>
              <li><a href="#services" onClick={scrollTo('services')}>Social Media Management</a></li>
              <li><a href="#services" onClick={scrollTo('services')}>Web Development</a></li>
            </ul>
          </div>

          {/* Column 4 — Contact */}
          <div className="footer-col">
            <h4>Contact</h4>
            <ul className="footer-contact-list">
              <li>
                <Mail size={14} />
                <a href="mailto:lionskingstudioproduction@gmail.com">lionskingstudioproduction@gmail.com</a>
              </li>
              <li>
                <Phone size={14} />
                <span>+91 7717786838 , +91 7258866055</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="footer-bottom">
          <p>
            &copy; 2025 Roar Digital Co. | Subsidiary of Lionsking Studio Pvt Ltd.
            All rights reserved.
          </p>
          <button
            className="back-to-top"
            onClick={scrollToTop}
            aria-label="Back to top"
          >
            <ArrowUp size={18} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
