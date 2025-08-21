import React from 'react';

const ITEMS = [
  { title: 'Happy Clients', desc: '500+ delighted homeowners', icon: '🎉' },
  { title: 'On-Time Delivery', desc: 'Committed project timelines', icon: '⏱️' },
  { title: 'Extra Storage', desc: 'Smart space optimization', icon: '📦' },
  { title: 'After-Service', desc: 'Free post-handover support', icon: '🛠️' },
  { title: 'No Hidden Cost', desc: 'Transparent pricing always', icon: '💰' },
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="why">
      <div className="container">
        <h2 className="section-title">Why Choose Us</h2>
        <p className="section-subtitle">Trust, transparency and timeless design</p>
        <div className="why-grid">
          {ITEMS.map((it) => (
            <div className="why-card" key={it.title}>
              <div className="why-icon">{it.icon}</div>
              <h3>{it.title}</h3>
              <p>{it.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
