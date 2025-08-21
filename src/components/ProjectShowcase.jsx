import React from 'react';

const ROOMS = [
  { name: 'Bedroom', img: '/img/bath_2.jpg' },
  { name: 'Kitchen', img: '/img/kitchen_1.jpg' },
  { name: 'Living',  img: '/img/inter_3.jpg' },
  { name: 'Dining',  img: '/img/kitchen_2.jpg' },
];

const GALLERY = [
  { name: 'Corporate Office', img: '/img/inter_2.jpg' },
  { name: 'Minimal Room', img: '/img/kitchen_3.jpg' },
  { name: 'Living Room', img: '/img/living_1.jpg' },
  { name: 'Dinning Hall', img: '/img/living_2.jpg' },
];

const VASTU = [
  { 
    name: '', 
    img: '/img/img_sun.jpg',
    description: [
      'The sun represents energy and positivity in your home.',
      'Proper placement can enhance health and harmony.'
    ]
  },
  { 
    name: '', 
    img: '/img/img_wheel.jpg',
    description: [
      'Wheels symbolize motion and progress.',
      'Aligning them properly brings prosperity.'
    ]
  },
  { 
    name: '', 
    img: '/img/img_life.jpg',
    description: [
      'Life elements guide your daily routines.',
      'They balance energy flow in living spaces.'
    ]
  },
  { 
    name: '', 
    img: '/img/img_acient.jpg',
    description: [
      'Ancient Vastu principles remain timeless.',
      'Incorporating them ensures peace and stability.'
    ]
  },
];


export default function ProjectShowcase() {
  return (
    <section id="gallery" className="showcase">
      <div className="container">
        <h2 className="section-title">Spaces We Transform</h2>
        <p className="section-subtitle">Bedroom • Kitchen • Living • Dining</p>
        <div className="room-grid">
          {ROOMS.map((r) => (
            <a className="room-card" key={r.name} href="#contact" style={{ '--bg': `url(${r.img})` }}>
              <span className="room-name">{r.name}</span>
            </a>
          ))}
        </div>

        <h3 className="section-title mt-lg">Modern Home Interior Designs</h3>
        <div className="gallery-grid">
          {GALLERY.map((g) => (
            <figure className="gallery-card" key={g.name}>
              <img src={g.img} alt={g.name} loading="lazy" />
              <figcaption>{g.name}</figcaption>
            </figure>
          ))}
        </div>

        
<h3 className="section-title mt-lg">Vastu & Harmonious Living</h3>
<div className="vastu-grid">
  {VASTU.map((v) => (
    <div className="vastu-card" key={v.name}>
      <div className="vastu-image" style={{ backgroundImage: `url(${v.img})` }}>
        <span className="vastu-name">{v.name}</span>
      </div>
      <div className="vastu-text">
        {v.description.map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>
    </div>
  ))}
</div>


      </div>
    </section>
  );
}
