import React from 'react';

export default function HeroSection() {
  return (
    <section id="home" className="hero">
      <div className="hero-overlay" />
      <div className="hero-content container">
        <h1>Transform Your Home with Elegant Interior Design</h1>
        <p>We craft modern, functional and timeless spaces tailored to your lifestyle.</p>
        <div className="hero-actions">
          <a href="#contact" className="btn btn-primary">Get Free Consultation</a>
          <a href="#gallery" className="btn btn-outline">View Our Work</a>
        </div>
        <div className="scroll-indicator" aria-hidden="true">↓</div>
      </div>
    </section>
  );
}
