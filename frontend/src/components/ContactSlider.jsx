import React, { useState } from 'react';
import { X, Send, Mail, User, MessageSquare } from 'lucide-react';
import './ContactSlider.css';

const ContactSlider = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // MOCK: Simulating form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      setFormData({ name: '', email: '', message: '' });
      
      setTimeout(() => {
        setSubmitStatus(null);
        onClose();
      }, 2000);
    }, 1500);
  };

  return (
    <>
      <div 
        className={`contact-overlay ${isOpen ? 'active' : ''}`}
        onClick={onClose}
      />
      <div className={`contact-slider ${isOpen ? 'open' : ''}`}>
        <button className="close-btn" onClick={onClose}>
          <X size={24} />
        </button>

        <div className="contact-content">
          <div className="contact-header">
            <h2 className="contact-title">Let's Build Something Amazing</h2>
            <p className="contact-subtitle">
              Tell us about your project and we'll get back to you within 24 hours.
            </p>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name" className="form-label">
                <User size={18} />
                Your Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                className="form-input"
                placeholder="John Doe"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email" className="form-label">
                <Mail size={18} />
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                className="form-input"
                placeholder="john@example.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="message" className="form-label">
                <MessageSquare size={18} />
                Project Details
              </label>
              <textarea
                id="message"
                name="message"
                className="form-textarea"
                placeholder="Tell us about your project, timeline, and budget..."
                rows="6"
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>

            <button 
              type="submit" 
              className="btn-primary submit-btn"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Sending...' : 'Send Message'}
              <Send size={20} />
            </button>

            {submitStatus === 'success' && (
              <div className="success-message">
                Message sent successfully! We'll be in touch soon.
              </div>
            )}
          </form>

          <div className="contact-info">
            <p className="info-text">
              Or reach us directly at <a href="mailto:hello@velocode.com" className="info-link">hello@velocode.com</a>
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default ContactSlider;