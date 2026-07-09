import React, { useState } from 'react';
import { Send, Mail, Phone, MapPin } from 'lucide-react';
import { FaFacebook, FaInstagram, FaLinkedinIn, FaTwitter } from 'react-icons/fa';
import './ContactUs.css';

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
  });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setStatus({ type: '', message: '' });

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setStatus({ type: 'success', message: 'Message sent successfully! We\'ll get back to you soon.' });
        setFormData({ name: '', email: '', phone: '' });
      } else {
        throw new Error('Failed to send');
      }
    } catch {
      setStatus({ type: 'error', message: 'Something went wrong. Please try again later.' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="contact" className="contact-section">
      <div className="contact-header">
        <span className="contact-label">Contact Us</span>
        <h2 className="contact-title">
          Get <span className="gradient-text">In Touch</span>
        </h2>
        <p className="contact-subtitle">
          Ready to make your brand Roar? Let's talk.
        </p>
      </div>

      <div className="contact-container">
        {/* Left — Form */}
        <div className="contact-form-wrapper">
          <form className="contact-form" onSubmit={handleSubmit} autoComplete="off">
            <div className="form-group">
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder=" "
                required
              />
              <label htmlFor="name">Name</label>
            </div>

            <div className="form-group">
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder=" "
              />
              <label htmlFor="email">Email (Optional)</label>
            </div>

            <div className="form-group">
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder=" "
                required
              />
              <label htmlFor="phone">Phone Number</label>
            </div>

            <button type="submit" className="submit-btn" disabled={isLoading}>
              {isLoading ? (
                <span className="btn-spinner"></span>
              ) : (
                <>
                  Send Message <Send size={18} />
                </>
              )}
            </button>

            {status.message && (
              <div className={`form-message ${status.type}`}>
                {status.message}
              </div>
            )}
          </form>
        </div>
      

       {/* Right — Info */}
       <div className="contact-info">
          <h3>Let's Create Something Powerful Together</h3>
          <p>
            Whether you're looking to launch a campaign, build your digital
            presence, or simply explore how we can help — reach out. Our team is
            ready to listen and deliver.
          </p>

          <div className="contact-details">
            <div className="contact-detail">
              <span className="detail-icon">
                <Mail size={18} />
              </span>
              <span className="detail-text">lionskingstudioproduction@gmail.com</span>
            </div>
            <div className="contact-detail">
              <span className="detail-icon">
                <Phone size={18} />
              </span>
              <span className="detail-text">+91 7717786838 , +91 7258866055</span>
            </div>
            <div className="contact-detail">
              <span className="detail-icon">
                <MapPin size={18} />
              </span>
              <span className="detail-text">154, 1st Floor, Maharaja Kameshwar Complex, Frazer Road, Patna, Bihar-800001</span>
            </div>
          </div>

          <div className="social-links">
            <a href="#" className="social-link" aria-label="Facebook">
              <FaFacebook size={18} />
            </a>
            <a href="#" className="social-link" aria-label="Instagram">
              <FaInstagram size={18} />
            </a>
            <a href="#" className="social-link" aria-label="LinkedIn">
              <FaLinkedinIn size={18} />
            </a>
            <a href="#" className="social-link" aria-label="Twitter / X">
              <FaTwitter size={18} />
            </a>
          </div>
        </div>


      </div>
    </section>
  );
};

export default ContactUs;
