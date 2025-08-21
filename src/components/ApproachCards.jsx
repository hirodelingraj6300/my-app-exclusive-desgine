import React from 'react';

const STEPS = [
  {
    tag: 'Concept',
    title: 'Discovery & Concept',
    desc: 'We learn your lifestyle, tastes and goals to define a clear brief.',
  },
  {
    tag: 'Design',
    title: 'Creative Design',
    desc: 'Material boards, 2D plans and 3D renders for crystal clarity.',
  },
  {
    tag: 'Build',
    title: 'Development & Renovation',
    desc: 'Quality execution with disciplined site management.',
  },
];

export default function ApproachCards() {
  return (
    <section id="services" className="approach">
      <div className="container">
        <h2 className="section-title">Our Approach</h2>
        <p className="section-subtitle">Concept → Design → Development</p>
        <div className="approach-grid">
          {STEPS.map((s, i) => (
            <div className={'approach-card step-' + (i + 1)} key={s.tag}>
              <span className="badge">{s.tag}</span>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
