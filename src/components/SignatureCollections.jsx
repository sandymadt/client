import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const collections = [
  {
    id: 'hoysala',
    title: 'Hoysala Grandeur',
    subtitle: '12th Century Revival',
    image: 'https://vishwakarmawoodcarvings.com/wp-content/uploads/2025/11/handcrafted-pooja-room-vishwakarma-1-scaled.webp',
  },
  {
    id: 'dravidian',
    title: 'Dravidian Temples',
    subtitle: 'South Indian Liturgy',
    image: 'https://vishwakarmawoodcarvings.com/wp-content/uploads/2025/11/belur-style-pooja-room-vishwakarma-768x1024.webp',
  },
  {
    id: 'contemporary',
    title: 'Sacred Modern',
    subtitle: 'Minimalist Devotion',
    image: 'https://vishwakarmawoodcarvings.com/wp-content/uploads/2025/11/entrance-door-floral-design-vishwakarma-scaled.webp',
  },
];

const SignatureCollections = () => (
  <section className="section-collections">
    <div className="container mx-auto px-8">
      <div className="collections-header">
        <div>
          <motion.span
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
            className="section-eyebrow"
          >
            Signature Series
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="section-title serif"
          >
            Our Collections
          </motion.h2>
        </div>
        <Link to="/gallery" className="text-link">
          View All <ArrowUpRight size={13} />
        </Link>
      </div>

      <div className="collections-grid">
        {collections.map((c, idx) => (
          <motion.div
            key={c.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: idx * 0.12 }}
            className="collection-card group"
          >
            <img src={c.image} alt={c.title} className="collection-card-img" />
            <div className="collection-card-gradient" />
            <div className="collection-card-content">
              <span className="collection-card-subtitle">{c.subtitle}</span>
              <div className="collection-card-bottom">
                <h3 className="collection-card-title serif">{c.title}</h3>
                <Link to="/gallery" className="collection-card-arrow">
                  <ArrowUpRight size={14} />
                </Link>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default SignatureCollections;
