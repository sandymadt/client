import React from 'react';
import Hero from '../components/Hero';
import LegacyStory from '../components/LegacyStory';
import SignatureCollections from '../components/SignatureCollections';
import MaterialShowcase from '../components/MaterialShowcase';
import ProductGallery from '../components/ProductGallery';
import Testimonials from '../components/Testimonials';
import ScrollProgress from '../components/ScrollProgress';
import { motion } from 'framer-motion';

const Home = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <ScrollProgress />
      <Hero />
      <LegacyStory />
      <SignatureCollections />
      <ProductGallery />
      <MaterialShowcase />
      <Testimonials />

      {/* Final CTA */}
      <section className="section-cta">
        <div className="container mx-auto px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="cta-inner"
          >
            <span className="section-eyebrow">Start a Project</span>
            <h2 className="section-title serif" style={{ color: '#fff' }}>
              Bring your vision to life in teak.
            </h2>
            <p className="cta-desc">
              Consult with our master artisans to begin your custom commission.
            </p>
            <div className="cta-buttons">
              <a href="/contact" className="cta-btn-primary">Inquire Now</a>
              <a href="tel:+916361204557" className="cta-btn-ghost">Call Us Directly</a>
            </div>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
};

export default Home;
