import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] },
});

const stats = [
  { value: '25+', label: 'Years' },
  { value: '1,200+', label: 'Pieces' },
  { value: '18', label: 'Artisans' },
];

const LegacyStory = () => (
  <section className="section-legacy">
    <div className="container mx-auto px-8">
      <div className="legacy-grid">

        {/* Image */}
        <motion.div {...fadeUp(0)} className="legacy-image-wrap">
          <img
            src="https://vishwakarmawoodcarvings.com/wp-content/uploads/2025/11/handcrafted-pooja-room-vishwakarma-1-scaled.webp"
            alt="Master artisan at work"
            className="legacy-image"
          />
          <div className="legacy-stats-bar">
            {stats.map((s) => (
              <div key={s.label} className="legacy-stat">
                <span className="legacy-stat-value serif">{s.value}</span>
                <span className="legacy-stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Text */}
        <div className="legacy-text">
          <motion.span {...fadeUp(0.1)} className="section-eyebrow">Our Heritage</motion.span>
          <motion.h2 {...fadeUp(0.2)} className="section-title serif">
            A Symphony of<br />
            <span className="italic font-light">Chisel &amp; Wood</span>
          </motion.h2>
          <motion.div {...fadeUp(0.3)} className="legacy-body">
            <p>
              Founded in 1998 by master artisan Lakshminarayana, Vishwakarma Wood Carvings was born to protect the dying art of ancient Indian temple carving.
            </p>
            <p>
              From three disciples to eighteen master carvers — we use no machines, no shortcuts. Only tradition, patience, and the finest Burma Teak in the world.
            </p>
          </motion.div>
          <motion.div {...fadeUp(0.4)}>
            <Link to="/about" className="text-link group">
              Our Full Story <ArrowRight size={13} className="group-hover-nudge" />
            </Link>
          </motion.div>
        </div>
      </div>
    </div>
  </section>
);

export default LegacyStory;
