import React from 'react';
import { Link } from 'react-router-dom';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content">
          <h1>Expert Legal Services You Can Trust</h1>
          <p>
            With over 20 years of combined experience, our team of dedicated attorneys 
            provides comprehensive legal solutions for individuals and businesses. 
            We're committed to achieving the best possible outcomes for our clients.
          </p>
          <div className="hero-buttons">
            <Link to="/#contact" className="btn">
              Get Free Consultation
            </Link>
            <Link to="/#services" className="btn btn-outline">
              Our Services
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
