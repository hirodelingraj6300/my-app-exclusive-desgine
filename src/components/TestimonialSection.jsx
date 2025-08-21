import React from 'react';

const REVIEWS = [
  { name: 'Aarav K.', quote: 'On-time delivery and flawless execution. Our living room feels brand new!', role: 'Bengaluru' },
  { name: 'Ishita P.', quote: 'Loved the 3D designs and the final result was even better.', role: 'Pune' },
  { name: 'Rohan S.', quote: 'Transparent pricing and great after-service. Highly recommended!', role: 'Hyderabad' },
];

export default function TestimonialSection() {
  return (
    <section className="testimonials">
      <div className="container">
        <h2 className="section-title">Happy Clients</h2>
        <p className="section-subtitle">Real stories from real homes</p>
        <div className="testimonial-row">
          {REVIEWS.map((r) => (
            <blockquote className="testimonial" key={r.name}>
              <p>“{r.quote}”</p>
              <footer>— {r.name}, <span>{r.role}</span></footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
