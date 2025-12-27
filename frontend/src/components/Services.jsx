import React from 'react';
import { Code, TrendingUp, Megaphone, Zap } from 'lucide-react';
import './Services.css';

const servicesData = [
  {
    icon: <Code size={32} />,
    title: 'Web Development',
    description: 'Custom websites and web applications built with cutting-edge technologies. From responsive frontends to scalable backends, we create digital experiences that perform.'
  },
  {
    icon: <TrendingUp size={32} />,
    title: 'SEO Services',
    description: 'Dominate search rankings with our data-driven SEO strategies. Technical optimization, content strategy, and continuous growth to bring your business to the top.'
  },
  {
    icon: <Megaphone size={32} />,
    title: 'Digital Marketing',
    description: 'Strategic campaigns that convert. From brand building to performance marketing, we leverage the latest tools and platforms to drive measurable results.'
  }
];

const Services = () => {
  return (
    <section id="services" className="services-section">
      <div className="services-container">
        <div className="services-header fade-in-up">
          <div className="section-badge">
            <Zap size={16} />
            <span>Our Services</span>
          </div>
          <h2 className="section-title">What We Do Best</h2>
          <p className="section-description">
            We combine technical excellence with creative innovation to deliver solutions that push boundaries.
          </p>
        </div>

        <div className="services-grid">
          {servicesData.map((service, index) => (
            <div 
              key={index} 
              className="service-card dark-hover fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="service-icon">
                {service.icon}
              </div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
              <div className="service-glow"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;