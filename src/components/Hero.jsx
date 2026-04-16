// ...existing code...
import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section id="hero" ref={ref} className="hero-section">
      {/* Background video */}
      <div className="hero-bg">
        <video autoPlay loop muted playsInline preload="metadata" className="hero-video">
          <source src="/hero.mp4" type="video/mp4" />
        </video>
        <div className="hero-overlay" />
      </div>

      {/* Content */}
      <motion.div style={{ y, opacity }} className="hero-content">
        <div className="container mx-auto px-8">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hero-eyebrow"
          >
            Est. 1998 · Bangalore, India
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="hero-headline serif"
          >
            Sacred Art,<br />
            <span className="hero-headline-accent">Carved by Hand.</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.55 }}
            className="hero-bottom"
          >
            <p className="hero-desc">
              18 master artisans preserving India's ancient temple carving tradition — in Burma Teak and Indian Rosewood.
            </p>
            <div className="hero-ctas">
              <Link to="/gallery">
                <button className="hero-btn-primary">
                  View Work <ArrowRight size={14} />
                </button>
              </Link>
              <Link to="/contact" className="hero-btn-ghost">
                Commission
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="hero-scroll-cue"
          >
            <motion.div animate={{ y: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
              <ChevronDown size={16} />
            </motion.div>
            <span>Scroll</span>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
// ...existing