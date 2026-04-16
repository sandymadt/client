import React from 'react';
import { motion } from 'framer-motion';

const materials = [
  {
    name: 'Burma Teak',
    desc: 'Golden-brown crown jewel of timbers. Known for its high oil content and legendary durability.',
    image: 'https://vishwakarmawoodcarvings.com/wp-content/uploads/2025/11/home-entry-wood-door-vishwakarma-768x1024.webp',
  },
  {
    name: 'Indian Rosewood',
    desc: 'Deep, chocolatey hues with striking veins. Reserved for the most intricate and sacred works.',
    image: 'https://vishwakarmawoodcarvings.com/wp-content/uploads/2025/11/belur-style-pooja-room-vishwakarma-768x1024.webp',
  },
];

const MaterialShowcase = () => (
  <section className="section-materials">
    <div className="container mx-auto px-8">
      <div className="text-center" style={{ marginBottom: '3.5rem' }}>
        <span className="section-eyebrow">Nature's Canvas</span>
        <h2 className="section-title serif">The Finest Timber</h2>
      </div>

      <div className="materials-grid">
        {materials.map((m, idx) => (
          <motion.div
            key={m.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: idx * 0.1 }}
            className="material-card group"
          >
            <img src={m.image} alt={m.name} className="material-card-img" />
            <div className="material-card-overlay" />
            <div className="material-card-content">
              <h3 className="material-card-title serif">{m.name}</h3>
              <p className="material-card-desc">{m.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default MaterialShowcase;
