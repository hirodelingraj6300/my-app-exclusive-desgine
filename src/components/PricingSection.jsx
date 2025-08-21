import React from 'react';

const PLANS = [
  { name: 'Essential', price: '₹3.9L', points: ['Modular kitchen', 'Wardrobe', 'Painting'], accent: 'accent-yellow' },
  { name: 'Eleganza', price: '₹6.9L', points: ['Kitchen + Wardrobe', 'False ceiling', 'Wall paneling'], accent: 'accent-teal' },
  { name: 'Eleganza Plus', price: '₹9.9L', points: ['Premium finishes', 'Lighting design', 'Smart storage'], accent: 'accent-blue' },
];

export default function PricingSection() {
  return (
    <section id="pricing" className="pricing">
      <div className="container">
        <h2 className="section-title">Transparent Pricing</h2>
        <p className="section-subtitle">Curated interior packages for every home</p>
        <div className="pricing-grid">
          {PLANS.map((p) => (
            <div className={'price-card ' + p.accent} key={p.name}>
              <h3>{p.name}</h3>
              <div className="price">{p.price}<small> onwards</small></div>
              <ul>
                {p.points.map((pt) => <li key={pt}>{pt}</li>)}
              </ul>
              <a className="btn btn-primary" href="#contact">Select Plan</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
