import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Dr. Ananya Rao',
    location: 'Bangalore',
    text: "The Hoysala Mandir created for our home is not just furniture — it's an heirloom. The attention to detail is astounding.",
    rating: 5,
  },
  {
    name: 'Sanjay Malhotra',
    location: 'Dubai',
    text: "Commissioning from overseas was daunting, but weekly video updates kept us informed. The final piece is superior to anything I've seen.",
    rating: 5,
  },
  {
    name: 'Meera & Rajesh K.',
    location: 'Mysore',
    text: "They created a custom door that perfectly married modern lines with traditional motifs. It's now the pride of our home.",
    rating: 5,
  },
];

const Testimonials = () => (
  <section className="section-testimonials">
    <div className="container mx-auto px-8">
      <div className="text-center" style={{ marginBottom: '3.5rem' }}>
        <motion.span
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          className="section-eyebrow"
        >
          Patron Voices
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="section-title serif"
        >
          What Our Clients Say
        </motion.h2>
      </div>

      <div className="testimonials-grid">
        {testimonials.map((t, idx) => (
          <motion.div
            key={t.name}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: idx * 0.1 }}
            className="testimonial-card"
          >
            <div className="testimonial-quote-icon">
              <Quote size={16} fill="currentColor" />
            </div>
            <div className="testimonial-stars">
              {[...Array(t.rating)].map((_, i) => (
                <Star key={i} size={12} className="testimonial-star" />
              ))}
            </div>
            <p className="testimonial-text">"{t.text}"</p>
            <div className="testimonial-author">
              <span className="testimonial-name">{t.name}</span>
              <span className="testimonial-location">{t.location}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Testimonials;
