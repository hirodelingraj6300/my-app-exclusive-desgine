import React from 'react';

export default function ContactFooter() {
  return (
    <footer id="contact" className="footer">
      <div className="container footer-grid">
        <div>
          <h3>InteriorNova</h3>
          <p className="small-text">We design spaces that breathe beauty and function.</p>
        </div>
        <div>
          <h4>Contact</h4>
          <ul className="list">
            <li>📞 +91 98765 43210</li>
            <li>✉️ hello@interiornova.in</li>
            <li>📍 Bengaluru • Pune • Hyderabad</li>
          </ul>
        </div>
        <div>
          <h4>Quick Links</h4>
          <ul className="list">
            <li><a href="#services">Services</a></li>
            <li><a href="#pricing">Pricing</a></li>
            <li><a href="#gallery">Gallery</a></li>
          </ul>
        </div>
        <div>
          <h4>Get a Quote</h4>
          <p className="small-text">Tell us about your space and goals.</p>
          <a href="#contact" className="btn btn-primary small-btn">WhatsApp Us</a>
        </div>
      </div>
      <div className="container footer-bottom">
        <small>© {new Date().getFullYear()} InteriorNova. All rights reserved.</small>
      </div>
    </footer>
  );
}
