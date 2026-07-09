import React from 'react';
import { Zap, Crown } from 'lucide-react';
import './AboutUs.css';

const AboutUs = () => {
  return (
    <section id="about" className="about-section">
      <div className="about-container">
        {/* Left Side — Content */}
        <div className="about-content reveal-left">
          <span className="about-label">Who We Are</span>
          <h2 className="about-title">
            About <span className="gradient-text">Roar Digital Co.</span>
          </h2>
          <p className="about-text">
            Roar Digital Co. is not just another digital marketing agency; we are a
            powerhouse designed to amplify your brand's voice in a crowded digital
            world. As a proud subsidiary of Lionsking Studio Pvt Ltd, we bring over
            8 years of deep-rooted industry experience in media production,
            storytelling, and strategic communication.
          </p>
          <p className="about-text">
            Founded and led by Satyam Swaraj, Roar Digital Co. was built with a
            clear vision: to bridge the gap between traditional media excellence and
            modern, fast-paced digital execution.
          </p>

          {/* Sub-sections */}
          <div className="about-subsection">
            <h3>
              <Zap size={20} /> Our Expertise
            </h3>
            <p>
              We specialize in navigating the complex digital landscape. Whether it
              is premium Content Creation, cutting-edge Digital Marketing,
              end-to-end Social Media Management, or high-profile Political
              Campaigns that require absolute precision—our expert team engineers
              tailored strategies that deliver massive impact.
            </p>
          </div>

          <div className="about-subsection">
            <h3>
              <Crown size={20} /> The Roar Advantage
            </h3>
            <p>
              Having spent nearly a decade in the media field, we understand that
              every brand, entity, or leader has a unique story. We don't just
              create noise; we build lasting narratives that resonate deeply with
              your audience. When you partner with us, your brand doesn't just get
              noticed—it Roars.
            </p>
          </div>
        </div>

        {/* Right Side — Visual */}
        <div className="about-visual reveal-right">
          {/* Shield / Hexagonal shape */}
          <div className="visual-shield">
            {/* Animated circuit nodes */}
            <span className="visual-node node-1"></span>
            <span className="visual-node node-2"></span>
            <span className="visual-node node-3"></span>
            <span className="visual-node node-4"></span>
            <span className="visual-node node-5"></span>

            {/* Connecting lines */}
            <span className="visual-line line-1"></span>
            <span className="visual-line line-2"></span>
            <span className="visual-line line-3"></span>
            <span className="visual-line line-4"></span>

            {/* Inner ring */}
            <span className="visual-ring"></span>
          </div>

          {/* Stat cards */}
          <div className="visual-stat stat-years">
            <span className="stat-number gradient-text">8+</span>
            <span className="stat-label">Years of Experience</span>
          </div>
          <div className="visual-stat stat-subsidiary">
            <span className="stat-label">Subsidiary of</span>
            <span className="stat-name gradient-text">Lionsking Studio Pvt Ltd</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
