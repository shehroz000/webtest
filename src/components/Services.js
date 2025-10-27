import React from 'react';
import './Services.css';

const Services = () => {
  const services = [
    {
      icon: '⚖️',
      title: 'Corporate Law',
      description: 'Comprehensive corporate legal services including mergers, acquisitions, and business formation.'
    },
    {
      icon: '🏠',
      title: 'Real Estate Law',
      description: 'Expert guidance on property transactions, zoning issues, and real estate disputes.'
    },
    {
      icon: '👥',
      title: 'Family Law',
      description: 'Sensitive handling of divorce, custody, and family legal matters with compassion.'
    },
    {
      icon: '💼',
      title: 'Employment Law',
      description: 'Protecting employee rights and helping businesses with employment compliance.'
    },
    {
      icon: '🏛️',
      title: 'Criminal Defense',
      description: 'Aggressive defense strategies for criminal charges and legal representation.'
    },
    {
      icon: '📋',
      title: 'Estate Planning',
      description: 'Comprehensive estate planning including wills, trusts, and probate services.'
    }
  ];

  return (
    <section id="services" className="services section">
      <div className="container">
        <div className="section-title">
          <h2>Our Legal Services</h2>
          <p>
            We provide comprehensive legal solutions across multiple practice areas, 
            ensuring our clients receive expert representation for all their legal needs.
          </p>
        </div>
        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-icon">
                {service.icon}
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
