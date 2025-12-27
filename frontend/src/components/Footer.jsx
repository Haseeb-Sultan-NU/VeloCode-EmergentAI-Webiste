import React from 'react';
import { Github, Linkedin, Twitter, Mail } from 'lucide-react';
import VLogo from './VLogo';
import './Footer.css';

const Footer = ({ onContactClick }) => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-grid">
          {/* Brand Section */}
          <div className="footer-brand">
            <div className="footer-logo">
              <VLogo />
              <span className="footer-company-name">VeloCode</span>
            </div>
            <p className="footer-tagline">
              Building the future of digital experiences, one line of code at a time.
            </p>
            <div className="footer-social">
              <a href="#" className="social-link" aria-label="Github">
                <Github size={20} />
              </a>
              <a href="#" className="social-link" aria-label="LinkedIn">
                <Linkedin size={20} />
              </a>
              <a href="#" className="social-link" aria-label="Twitter">
                <Twitter size={20} />
              </a>
              <a href="#" className="social-link" aria-label="Email">
                <Mail size={20} />
              </a>
            </div>
          </div>

          {/* Services */}
          <div className="footer-column">
            <h4 className="footer-heading">Services</h4>
            <ul className="footer-links">
              <li><a href="#services">Web Development</a></li>
              <li><a href="#services">SEO Services</a></li>
              <li><a href="#services">Digital Marketing</a></li>
            </ul>
          </div>

          {/* Company */}
          <div className="footer-column">
            <h4 className="footer-heading">Company</h4>
            <ul className="footer-links">
              <li><a href="#portfolio">Portfolio</a></li>
              <li><a href="#testimonials">Testimonials</a></li>
              <li><a onClick={onContactClick} style={{ cursor: 'pointer' }}>Contact</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="footer-column">
            <h4 className="footer-heading">Get in Touch</h4>
            <ul className="footer-links">
              <li><a href="mailto:hello@velocode.com">hello@velocode.com</a></li>
              <li><a href="tel:+1234567890">+1 (234) 567-890</a></li>
            </ul>
            <button onClick={onContactClick} className="footer-cta btn-primary" style={{ marginTop: '20px' }}>
              Start a Project
            </button>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">
            © {new Date().getFullYear()} VeloCode. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;