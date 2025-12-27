import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import './Testimonials.css';

const testimonialsData = [
  {
    id: 1,
    name: 'Sarah Chen',
    position: 'CEO, TechVision Inc.',
    content: 'VeloCode transformed our digital presence completely. Their expertise in modern web technologies and SEO strategies helped us achieve a 300% increase in organic traffic within 6 months.',
    rating: 5
  },
  {
    id: 2,
    name: 'Marcus Rodriguez',
    position: 'Founder, StartupX',
    content: 'Working with VeloCode was an absolute game-changer. They delivered a stunning, high-performance web application that exceeded all our expectations. The attention to detail is unmatched.',
    rating: 5
  },
  {
    id: 3,
    name: 'Emily Watson',
    position: 'Marketing Director, GrowthCo',
    content: 'The digital marketing campaigns VeloCode created for us drove exceptional results. Their data-driven approach and creative strategies helped us scale from 0 to 50K users in just 4 months.',
    rating: 5
  },
  {
    id: 4,
    name: 'David Park',
    position: 'CTO, FinanceHub',
    content: 'VeloCode\'s technical prowess is impressive. They built our entire fintech platform with cutting-edge security and scalability. The code quality and architecture are top-tier.',
    rating: 5
  }
];

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonialsData.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonialsData.length) % testimonialsData.length);
  };

  return (
    <section id="testimonials" className="testimonials-section">
      <div className="testimonials-container">
        <div className="testimonials-header fade-in-up">
          <div className="section-badge">
            <Quote size={16} />
            <span>Testimonials</span>
          </div>
          <h2 className="section-title">What Our Clients Say</h2>
          <p className="section-description">
            Don't just take our word for it - hear from the companies we've helped transform.
          </p>
        </div>

        <div className="testimonial-carousel">
          <button onClick={prevTestimonial} className="carousel-btn carousel-btn-prev">
            <ChevronLeft size={24} />
          </button>

          <div className="testimonial-track">
            {testimonialsData.map((testimonial, index) => {
              const offset = index - currentIndex;
              const isActive = index === currentIndex;

              return (
                <div
                  key={testimonial.id}
                  className={`testimonial-card ${isActive ? 'active' : ''}`}
                  style={{
                    transform: `translateX(${offset * 110}%) scale(${
                      isActive ? 1 : 0.8
                    })`,
                    opacity: Math.abs(offset) <= 1 ? 1 : 0,
                    zIndex: isActive ? 10 : 1,
                    pointerEvents: isActive ? 'auto' : 'none'
                  }}
                >
                  <Quote className="testimonial-quote-icon" size={48} />
                  <p className="testimonial-content">{testimonial.content}</p>
                  <div className="testimonial-footer">
                    <div className="testimonial-author">
                      <div className="author-avatar">
                        {testimonial.name.charAt(0)}
                      </div>
                      <div className="author-info">
                        <h4 className="author-name">{testimonial.name}</h4>
                        <p className="author-position">{testimonial.position}</p>
                      </div>
                    </div>
                    <div className="testimonial-rating">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <span key={i} className="star">★</span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <button onClick={nextTestimonial} className="carousel-btn carousel-btn-next">
            <ChevronRight size={24} />
          </button>
        </div>

        <div className="carousel-dots">
          {testimonialsData.map((_, index) => (
            <button
              key={index}
              className={`dot ${index === currentIndex ? 'active' : ''}`}
              onClick={() => setCurrentIndex(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;