import React, { useState } from 'react';
import { Layers } from 'lucide-react';
import { portfolioData } from '../data/mockData';
import './Portfolio.css';

const Portfolio = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  return (
    <section id="portfolio" className="portfolio-section">
      <div className="portfolio-container">
        <div className="portfolio-header fade-in-up">
          <div className="section-badge">
            <Layers size={16} />
            <span>Our Work</span>
          </div>
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-description">
            Explore our portfolio of cutting-edge digital solutions that have transformed businesses.
          </p>
        </div>

        <div className="portfolio-stack">
          {portfolioData.map((project, index) => {
            const isHovered = hoveredIndex === index;
            const isBeforeHovered = hoveredIndex !== null && index < hoveredIndex;
            
            return (
              <div
                key={project.id}
                className={`portfolio-book ${
                  isHovered ? 'book-expanded' : ''
                } ${
                  isBeforeHovered ? 'book-pushed-left' : ''
                }`}
                style={{
                  '--book-index': index,
                  '--book-color': project.color,
                  transform: isHovered 
                    ? 'translateX(0) scale(1.05) rotateY(0deg)' 
                    : isBeforeHovered
                    ? `translateX(-${(hoveredIndex - index) * 30}px)`
                    : 'translateX(0)',
                  zIndex: isHovered ? 100 : portfolioData.length - index
                }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <div className="book-spine" style={{ background: project.color }}>
                  <span className="book-spine-text">{project.title}</span>
                </div>
                <div className="book-content">
                  <div className="book-header">
                    <h3 className="book-title">{project.title}</h3>
                    <span className="book-category">{project.category}</span>
                  </div>
                  <p className="book-description">{project.description}</p>
                  <div className="book-tech">
                    {project.technologies.map((tech, i) => (
                      <span key={i} className="tech-tag">{tech}</span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;