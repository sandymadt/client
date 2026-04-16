import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Palette, Ruler, TreeDeciduous, Hammer, Sparkles, PackageCheck,
  ArrowRight, ChevronDown,
} from 'lucide-react';
import { Link } from 'react-router-dom';

/* ─────────────────────────────────────────────
   Step data — enriched with detail bullets & image
───────────────────────────────────────────── */
const steps = [
  {
    icon: Palette,
    number: '01',
    title: 'Consultation',
    tagline: 'We listen before we create',
    desc: 'Every piece begins with a deep conversation. We study your space, your vision, and the spiritual intent behind the commission — before a single design is sketched.',
    bullets: [
      'In-person or video consultation at your convenience',
      'Study of space dimensions & placement context',
      'Discussion of motifs, styles & cultural references',
      'Advance design estimate provided',
    ],
    image: 'public/download.jfif',
    imageAlt: 'Artisan consulting with a client over wood carving design plans',
    duration: '1–2 Days',
  },
  {
    icon: Ruler,
    number: '02',
    title: 'Design & Drafting',
    tagline: 'Precision traced on paper first',
    desc: 'Our designers create detailed hand-drawn or CAD drafts of the proposed carving. Every motif, proportion, and panel is reviewed and approved by you before wood is touched.',
    bullets: [
      'Hand-drawn or digital design drafts',
      'Scale drawings with exact panel dimensions',
      'Revision rounds until your complete satisfaction',
      '3D mockup for complex projects on request',
    ],
    image: 'https://vishwakarmawoodcarvings.com/wp-content/uploads/2025/11/entrance-door-floral-design-vishwakarma-scaled.webp',
    imageAlt: 'Detailed design draft for an intricately carved wood panel',
    duration: '3–7 Days',
  },
  {
    icon: TreeDeciduous,
    number: '03',
    title: 'Wood Selection',
    tagline: 'The right timber makes all the difference',
    desc: 'We hand-select premium-grade Burma Teak, Rosewood, or Honne from certified, ethically sourced suppliers. Each plank is inspected for grain alignment, density, and moisture content.',
    bullets: [
      'Certified government-approved suppliers only',
      'Selection based on use case & environment',
      'Client presented wood samples for approval',
      'Seasoned timber to prevent warping',
    ],
    image: 'https://vishwakarmawoodcarvings.com/wp-content/uploads/2025/11/home-entry-wood-door-vishwakarma-768x1024.webp',
    imageAlt: 'Master artisan selecting premium Burma teak for a commission',
    duration: '2–4 Days',
  },
  {
    icon: Hammer,
    number: '04',
    title: 'Hand Carving',
    tagline: 'The soul of our craft',
    desc: 'Our master artisans — each with 10–30 years of experience — bring the design to life using traditional chisels, gouges, and mallets. This is purely human work; no CNC is ever used.',
    bullets: [
      'Dedicated master artisan per commission',
      'Zero CNC — 100% handcrafted every detail',
      'Daily progress photographs shared with client',
      'Strict quality checks at each carving stage',
    ],
    image: 'https://vishwakarmawoodcarvings.com/wp-content/uploads/2025/11/handcrafted-pooja-room-vishwakarma-1-scaled.webp',
    imageAlt: 'Master artisan hand carving teak wood with traditional tools',
    duration: '2 Weeks – 6 Months',
  },
  {
    icon: Sparkles,
    number: '05',
    title: 'Finishing & Polish',
    tagline: 'Beauty revealed, grain elevated',
    desc: 'Each piece undergoes meticulous hand-sanding across multiple grits followed by application of natural oils and lacquers that enhance the wood grain while providing lasting protection.',
    bullets: [
      'Multi-stage hand-sanding process',
      'Natural oil finish options (tung, linseed, danish)',
      'Lacquer or wax top coat for durability',
      'Colour matching available on request',
    ],
    image: 'https://vishwakarmawoodcarvings.com/wp-content/uploads/2025/11/pooja-room-hoysala-style-house-interior-teakwood-vishwakarma-scaled.webp',
    imageAlt: 'Finished hand-polished teak carving with natural oil treatment',
    duration: '3–7 Days',
  },
  {
    icon: PackageCheck,
    number: '06',
    title: 'Delivery & Installation',
    tagline: 'Delivered with the care it deserves',
    desc: 'Each piece is individually wrapped in acid-free tissue and secured in custom foam-lined wooden crates. Our professional installation team ensures every panel fits precisely as designed.',
    bullets: [
      'Custom-built foam-crated packaging per piece',
      'Specialist art-freight handling partners',
      'Professional installation team for large pieces',
      'Pan-India delivery + international on request',
    ],
    image: 'https://vishwakarmawoodcarvings.com/wp-content/uploads/2025/11/belur-style-pooja-room-vishwakarma-768x1024.webp',
    imageAlt: 'Completed Hoysala-style pooja room successfully installed at client home',
    duration: '1–5 Days',
  },
];

/* ─────────────────────────────────────────────
   ProcessSection – used both on Home and Process page
───────────────────────────────────────────── */
const ProcessSection = ({ compact = false }) => {
  const [activeStep, setActiveStep] = useState(0);
  const current = steps[activeStep];

  /* Compact mode = simple 3-col grid used on Home page */
  if (compact) {
    return (
      <section className="py-14 bg-white relative overflow-hidden" aria-label="Our process">
        <div className="container mx-auto px-6">
          <div className="text-center mb-10">
            <span className="text-accent font-bold tracking-[0.3em] uppercase text-sm mb-4 block">
              Our Traditional Method
            </span>
            <h2 className="text-4xl md:text-5xl mb-4">The Journey of a Masterpiece</h2>
            <div className="w-24 h-1 bg-primary mx-auto" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-6 rounded-2xl border border-gray-100 bg-[#FAF9F6]/50 hover:bg-white hover:shadow-xl transition-all duration-500 group"
              >
                <div className="w-12 h-12 bg-white rounded-xl shadow-md border border-gray-50 flex items-center justify-center text-primary mb-5 group-hover:scale-110 transition-transform">
                  <step.icon size={24} aria-hidden="true" />
                </div>
                <h3 className="text-xl mb-3 text-primary">{step.number}. {step.title}</h3>
                <p className="text-text-muted leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  /* Full / page mode */
  return (
    <section className="process-steps-section" aria-label="Our crafting process steps">

      {/* ── Step selector tabs ── */}
      <div className="process-tabs-wrap" role="tablist" aria-label="Process steps">
        {steps.map((step, i) => (
          <button
            key={step.number}
            role="tab"
            aria-selected={activeStep === i}
            aria-controls={`process-panel-${i}`}
            id={`process-tab-${i}`}
            onClick={() => setActiveStep(i)}
            className={`process-tab ${activeStep === i ? 'process-tab--active' : ''}`}
          >
            <span className="process-tab-num" aria-hidden="true">{step.number}</span>
            <span className="process-tab-name">{step.title}</span>
            {activeStep === i && (
              <motion.div
                layoutId="process-tab-indicator"
                className="process-tab-indicator"
                aria-hidden="true"
              />
            )}
          </button>
        ))}
      </div>

      {/* ── Active step detail panel ── */}
      <div className="container mx-auto px-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStep}
            id={`process-panel-${activeStep}`}
            role="tabpanel"
            aria-labelledby={`process-tab-${activeStep}`}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.38, ease: [0.4, 0, 0.2, 1] }}
            className="process-panel"
          >
            {/* Text side */}
            <div className="process-panel-text">
              <div className="process-panel-header">
                <div className="process-panel-icon" aria-hidden="true">
                  <current.icon size={26} />
                </div>
                <div>
                  <span className="process-panel-num">{current.number}</span>
                  <span className="process-panel-duration">{current.duration}</span>
                </div>
              </div>
              <h2 className="process-panel-title">{current.title}</h2>
              <p className="process-panel-tagline">{current.tagline}</p>
              <p className="process-panel-desc">{current.desc}</p>
              <ul className="process-bullets" aria-label="Process details">
                {current.bullets.map(b => (
                  <li key={b} className="process-bullet-item">
                    <span className="process-bullet-dot" aria-hidden="true" />
                    {b}
                  </li>
                ))}
              </ul>

              {/* Prev / Next navigation */}
              <div className="process-nav">
                <button
                  className="process-nav-btn"
                  onClick={() => setActiveStep(p => Math.max(0, p - 1))}
                  disabled={activeStep === 0}
                  aria-label="Previous step"
                >
                  ← Previous
                </button>
                {activeStep < steps.length - 1 ? (
                  <button
                    className="process-nav-btn process-nav-btn--next"
                    onClick={() => setActiveStep(p => p + 1)}
                    aria-label="Next step"
                  >
                    Next Step <ArrowRight size={14} aria-hidden="true" />
                  </button>
                ) : (
                  <Link to="/contact">
                    <button className="btn-primary" aria-label="Start your commission">
                      Start Your Commission <ArrowRight size={14} aria-hidden="true" />
                    </button>
                  </Link>
                )}
              </div>
            </div>

            {/* Image side */}
            <div className="process-panel-img-wrap">
              <img
                src={current.image}
                alt={current.imageAlt}
                className="process-panel-img"
                loading="lazy"
                decoding="async"
                width="700"
                height="900"
              />
              <div className="process-panel-img-badge" aria-hidden="true">
                <span className="process-panel-badge-num">{current.number}</span>
                <span className="process-panel-badge-label">{current.title}</span>
              </div>
              <div className="process-panel-img-overlay" aria-hidden="true" />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* ── Progress bar ── */}
      <div className="process-progress-bar" aria-hidden="true">
        <div
          className="process-progress-fill"
          style={{ width: `${((activeStep + 1) / steps.length) * 100}%` }}
        />
      </div>
    </section>
  );
};

export default ProcessSection;
