import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Shield, Award, Phone } from 'lucide-react';
import ProcessSection from '../components/ProcessSection';

const commitments = [
  { icon: Clock,   label: 'Transparent timelines', desc: 'A clear schedule agreed before work begins' },
  { icon: Shield,  label: 'No surprises in cost',  desc: 'Fixed quote — no hidden extras' },
  { icon: Award,   label: '1-Year craftsmanship warranty', desc: 'Any defect, we make it right' },
  { icon: Phone,   label: 'Direct artisan access',  desc: 'Speak to the team working on your piece' },
];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.55, delay },
});

const ProcessPage = () => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="process-page"
  >

    {/* ── Hero ── */}
    <div className="process-hero">
      <div className="process-hero-bg" aria-hidden="true" />
      <div className="container mx-auto px-6 process-hero-inner">
        <motion.div {...fadeUp(0.1)} className="process-hero-text">
          <span className="process-eyebrow">How We Work</span>
          <h1 className="process-hero-title">
            From Vision to<br /><em>Masterpiece</em>
          </h1>
          <p className="process-hero-desc">
            Every commission follows a meticulous 6-step journey — transparent, collaborative, and 
            guided by master artisans at every stage.
          </p>
          <div className="process-hero-stats" aria-label="Key process facts">
            <div className="process-hero-stat">
              <span className="process-hero-stat-num">6</span>
              <span className="process-hero-stat-label">Defined Stages</span>
            </div>
            <div className="process-hero-stat-divider" aria-hidden="true" />
            <div className="process-hero-stat">
              <span className="process-hero-stat-num">100%</span>
              <span className="process-hero-stat-label">Hand-Carved</span>
            </div>
            <div className="process-hero-stat-divider" aria-hidden="true" />
            <div className="process-hero-stat">
              <span className="process-hero-stat-num">0</span>
              <span className="process-hero-stat-label">CNC Machines</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>

    {/* ── Interactive process steps ── */}
    <ProcessSection compact={false} />

    {/* ── Commitments bar ── */}
    <div className="container mx-auto px-6">
      <motion.div {...fadeUp(0)} className="process-commitments">
        <p className="process-commit-heading">Our guarantee to every client</p>
        <div className="process-commit-grid">
          {commitments.map((c, i) => (
            <motion.div key={c.label} {...fadeUp(i * 0.08)} className="process-commit-item">
              <div className="process-commit-icon" aria-hidden="true">
                <c.icon size={18} />
              </div>
              <div>
                <p className="process-commit-label">{c.label}</p>
                <p className="process-commit-desc">{c.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* ── Bottom CTA ── */}
      <motion.div {...fadeUp(0)} className="process-cta">
        <div className="process-cta-text">
          <h2 className="process-cta-title">Ready to Begin?</h2>
          <p className="process-cta-sub">
            Tell us about your project — our artisans will guide you through every step.
          </p>
        </div>
        <div className="process-cta-actions">
          <Link to="/contact">
            <button className="btn-white" aria-label="Go to contact page">
              Start Your Commission
              <ArrowRight size={15} aria-hidden="true" />
            </button>
          </Link>
          <a href="tel:+916361204557" className="process-cta-phone" aria-label="Call us">
            +91 6361-204557
          </a>
        </div>
      </motion.div>
    </div>

  </motion.div>
);

export default ProcessPage;
