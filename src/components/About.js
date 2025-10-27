import React from 'react';
import './About.css';

const About = () => {
  return (
    <section id="about" className="about section">
      <div className="container">
        <div className="about-content">
          <div className="about-text">
            <h2>About Knoll & Walters</h2>
            <p>
              Founded in 2003, Knoll & Walters has been serving clients with integrity, 
              dedication, and exceptional legal expertise. Our firm specializes in providing 
              comprehensive legal solutions tailored to meet the unique needs of each client.
            </p>
            <p>
              We believe in building lasting relationships with our clients through transparent 
              communication, strategic thinking, and unwavering commitment to achieving their 
              legal objectives. Our team combines decades of experience with innovative 
              approaches to deliver outstanding results.
            </p>
            <div className="about-stats">
              <div className="stat">
                <span className="stat-number">500+</span>
                <span className="stat-label">Cases Won</span>
              </div>
              <div className="stat">
                <span className="stat-number">20+</span>
                <span className="stat-label">Years Experience</span>
              </div>
              <div className="stat">
                <span className="stat-number">98%</span>
                <span className="stat-label">Success Rate</span>
              </div>
            </div>
          </div>
          <div className="about-image">
            <img 
              src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80" 
              alt="Law firm office" 
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
