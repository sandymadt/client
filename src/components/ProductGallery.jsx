import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const products = [
  {
    category: 'Pooja Temples',
    image: 'https://vishwakarmawoodcarvings.com/wp-content/uploads/2025/11/handcrafted-pooja-room-vishwakarma-1-scaled.webp',
    title: 'The Royal Gopuram Mandir',
  },
  {
    category: 'Entrances',
    image: 'https://vishwakarmawoodcarvings.com/wp-content/uploads/2025/11/entrance-door-floral-design-vishwakarma-scaled.webp',
    title: 'Double Leaf Pooja Door',
  },
  {
    category: 'Wall Panels',
    image: 'https://vishwakarmawoodcarvings.com/wp-content/uploads/2025/11/ganesha-pooja-room-wood-carving-vishwakarma-scaled.webp',
    title: 'Ashtalakshmi Motif Panel',
  },
  {
    category: 'Interiors',
    image: 'https://vishwakarmawoodcarvings.com/wp-content/uploads/2025/11/pooja-room-hoysala-style-house-interior-teakwood-vishwakarma-scaled.webp',
    title: 'Hoysala Interior Set',
  },
];

const ProductGallery = () => (
  <section className="section-gallery" aria-label="Featured creations gallery">
    <div className="container mx-auto px-8">
      <div className="gallery-header">
        <div className="gallery-header-content">
          <span className="section-eyebrow">Curated Works</span>
          <h2 className="section-title serif">Featured Creations</h2>
          <p className="gallery-description">Explore our exceptional collection of handcrafted teak masterpieces. Each piece represents the pinnacle of traditional craftsmanship, meticulously designed and carved by our master artisans.</p>
        </div>
        <Link to="/gallery" className="gallery-link">
          <span>Explore Full Gallery</span>
          <ArrowRight size={16} />
        </Link>
      </div>

      <div className="gallery-grid">
        {products.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.08 }}
            className="gallery-card group"
          >
            <img
              src={item.image}
              alt={`${item.title} — handcrafted ${item.category.toLowerCase()}`}
              className="gallery-card-img"
              loading={i < 2 ? 'eager' : 'lazy'}
            />
            <div className="gallery-card-gradient" />
            <div className="gallery-card-content">
              <span className="gallery-card-category">{item.category}</span>
              <h3 className="gallery-card-title serif">{item.title}</h3>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ProductGallery;
