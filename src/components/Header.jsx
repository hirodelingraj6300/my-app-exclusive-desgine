import React, { useEffect, useState } from 'react';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={
      'site-header ' + (scrolled ? 'site-header--scrolled' : 'site-header--top')
    }>
      <div className="container nav">
        <div className="brand">
          <span className="brand-logo">IN</span>
          <div className="brand-text">
            <strong>InteriorNova</strong>
            <small>Luxury • Functional • Timeless</small>
          </div>
        </div>

        <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle Menu">
          <span /><span /><span />
        </button>

        <nav className={'menu ' + (menuOpen ? 'menu--open' : '')}>
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#pricing">Pricing</a>
          <a href="#gallery">Gallery</a>
          <a href="#contact" className="cta-link">Contact</a>
        </nav>

        <a href="#contact" className="btn cta-desktop">Get Free Quote</a>
      </div>
    </header>
  );
}
