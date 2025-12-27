import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import VLogo from './VLogo';
import './Header.css';

const Header = ({ onContactClick }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className="dark-header">
      <div className="header-content">
        <div className="logo-container" onClick={() => scrollToSection('hero')}>
          <VLogo />
          <span className="company-name">VeloCode</span>
        </div>

        {/* Desktop Navigation */}
        <nav className="dark-nav">
          <a onClick={() => scrollToSection('services')} className="dark-nav-link">Services</a>
          <a onClick={() => scrollToSection('portfolio')} className="dark-nav-link">Portfolio</a>
          <a onClick={() => scrollToSection('testimonials')} className="dark-nav-link">Testimonials</a>
          <button onClick={onContactClick} className="btn-primary">Get in Touch</button>
        </nav>

        {/* Mobile Menu Button */}
        <button className="mobile-menu-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="mobile-menu">
          <a onClick={() => scrollToSection('services')} className="mobile-nav-link">Services</a>
          <a onClick={() => scrollToSection('portfolio')} className="mobile-nav-link">Portfolio</a>
          <a onClick={() => scrollToSection('testimonials')} className="mobile-nav-link">Testimonials</a>
          <button onClick={() => { onContactClick(); setMobileMenuOpen(false); }} className="btn-primary" style={{ width: '100%' }}>Get in Touch</button>
        </div>
      )}
    </header>
  );
};

export default Header;