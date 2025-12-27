import React from 'react';
import Spline from '@splinetool/react-spline';
import { ArrowRight, Sparkles } from 'lucide-react';
import './Hero.css';

const Hero = ({ onContactClick }) => {
  return (
    <section id="hero" className="hero-section">
      <div className="hero-grid">
        {/* Left Content */}
        <div className="hero-content">
          <div className="hero-badge fade-in-up">
            <Sparkles size={16} />
            <span>Next-Gen Web Development</span>
          </div>
          <h1 className="hero-title fade-in-up" style={{ animationDelay: '0.1s' }}>
            Building Digital
            <br />
            <span className="gradient-text">Experiences</span>
            <br />
            for the Future
          </h1>
          <p className="hero-description fade-in-up" style={{ animationDelay: '0.2s' }}>
            We craft cutting-edge web applications, optimize your digital presence with advanced SEO, 
            and drive growth through innovative digital marketing strategies.
          </p>
          <div className="hero-buttons fade-in-up" style={{ animationDelay: '0.3s' }}>
            <button onClick={onContactClick} className="btn-primary">
              Start a Project
              <ArrowRight size={20} />
            </button>
            <button onClick={() => document.getElementById('portfolio').scrollIntoView({ behavior: 'smooth' })} className="btn-secondary">
              View Our Work
            </button>
          </div>
        </div>

        {/* Right 3D Element */}
        <div className="hero-spline fade-in-up" style={{ animationDelay: '0.4s' }}>
          <div className="spline-container">
            <Spline scene="https://prod.spline.design/NbVmy6DPLhY-5Lvg/scene.splinecode" />
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="scroll-indicator">
        <div className="scroll-line"></div>
      </div>
    </section>
  );
};

export default Hero;