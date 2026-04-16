import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, Hammer, Leaf, Star, Award, Users, MapPin } from 'lucide-react';

/* ─────────────────────────────────────────────
   Data
───────────────────────────────────────────── */
const stats = [
  { number: '25+', label: 'Years of Craft' },
  { number: '1,200+', label: 'Pieces Delivered' },
  { number: '18', label: 'Master Artisans' },
  { number: '12+', label: 'States Served' },
];

const values = [
  {
    icon: Hammer,
    title: 'Pure Handcraft',
    desc: 'Every chisel stroke is made by human hands. Zero CNC, zero compromise. Each piece carries the unique energy of its maker.',
  },
  {
    icon: Leaf,
    title: 'Ethical Sourcing',
    desc: 'We procure only from certified, government-approved timber suppliers — choosing heritage wood responsibly and sustainably.',
  },
  {
    icon: Star,
    title: 'Sacred Tradition',
    desc: 'Our motifs are drawn from centuries of Dravidian, Hoysala, and Nāgara temple art — living scripture in wood.',
  },
  {
    icon: Award,
    title: 'Uncompromised Quality',
    desc: 'Every commission undergoes a rigorous fine-finishing process. We deliver nothing we would not proudly place in our own home.',
  },
];

const milestones = [
  { year: '1998', title: 'Founded in Bangalore', desc: 'Began as a small workshop in Yelahanka with two master artisans and a profound belief in hand-carved art.' },
  { year: '2005', title: 'First Temple Commission', desc: 'Completed our first major temple commission — a 12-foot intricately carved gopuram for a private trust in Chennai.' },
  { year: '2012', title: 'International Reach', desc: 'Began fulfilling commissions for the Indian diaspora abroad — UAE, USA, UK, and Singapore.' },
  { year: '2018', title: 'Studio Expansion', desc: 'Extended our studio to house 18 specialist artisans, each mastering a unique carving discipline.' },
  { year: '2024', title: '1,000th Piece Delivered', desc: 'A personal milestone — our 1,000th handcrafted piece, a grand rosewood mandir, was delivered to a family in Hyderabad.' },
];

const galleryImages = [
  {
    src: 'https://vishwakarmawoodcarvings.com/wp-content/uploads/2025/11/handcrafted-pooja-room-vishwakarma-1-scaled.webp',
    alt: 'Grand handcrafted pooja room by Vishwakarma Wood Carvings',
    span: 'tall',
  },
  {
    src: 'https://vishwakarmawoodcarvings.com/wp-content/uploads/2025/11/entrance-door-floral-design-vishwakarma-scaled.webp',
    alt: 'Carved teak entrance door with floral motifs',
    span: 'normal',
  },
  {
    src: 'https://vishwakarmawoodcarvings.com/wp-content/uploads/2025/11/ganesha-pooja-room-wood-carving-vishwakarma-scaled.webp',
    alt: 'Ganesha motif carved into pooja room panel',
    span: 'normal',
  },
  {
    src: 'https://vishwakarmawoodcarvings.com/wp-content/uploads/2025/11/belur-style-pooja-room-vishwakarma-768x1024.webp',
    alt: 'Belur Hoysala style pooja room commission',
    span: 'wide',
  },
];

/* ─────────────────────────────────────────────
   Sub-components
───────────────────────────────────────────── */
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, delay },
});

const About = () => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="about-page"
  >

    {/* ══ 1. HERO ══════════════════════════════ */}
    <section className="about-hero" aria-label="About Vishwakarma Wood Carvings">
      <div className="about-hero-img-wrap" aria-hidden="true">
        <img
          src="https://vishwakarmawoodcarvings.com/wp-content/uploads/2025/06/1EFAB4F6-4D07-4D87-A259-8DC276E91557-1-768x960.webp"
          alt=""
          className="about-hero-img"
          loading="eager"
          decoding="async"
          width="768"
          height="960"
        />
        <div className="about-hero-overlay" />
      </div>
      <div className="about-hero-content">
        <motion.div {...fadeUp(0.1)} className="about-hero-text">
          <span className="about-eyebrow">The Artisan Legacy</span>
          <h1 className="about-hero-title">
            Generations of<br /><em>Pure Craftsmanship</em>
          </h1>
          <p className="about-hero-desc">
            Vishwakarma Wood Carvings was founded with a single mission: to preserve and celebrate 
            the ancient tradition of handcrafted wooden art — one chisel stroke at a time.
          </p>
          <div className="about-hero-ctas">
            <Link to="/gallery" aria-label="Explore our gallery">
              <button className="btn-white">Explore Gallery <ArrowRight size={16} aria-hidden="true" /></button>
            </Link>
            <Link to="/contact" aria-label="Commission a piece">
              <button className="btn-outline-white">Commission a Piece</button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>

    {/* ══ 2. STATS BAR ═════════════════════════ */}
    <section className="about-stats" aria-label="Key statistics">
      {stats.map((s, i) => (
        <motion.div
          key={s.label}
          {...fadeUp(i * 0.1)}
          className="about-stat"
        >
          <span className="about-stat-num">{s.number}</span>
          <span className="about-stat-label">{s.label}</span>
        </motion.div>
      ))}
    </section>

    <div className="container mx-auto px-6">

      {/* ══ 3. STORY SECTION ═════════════════════ */}
      <section className="about-story" aria-label="Our story">
        <div className="about-story-grid">
          <motion.div {...fadeUp(0)} className="about-story-text">
            <span className="about-eyebrow about-eyebrow--dark">Our Story</span>
            <h2 className="about-section-title">
              Born from a belief that <em>craft is prayer</em>
            </h2>
            <p className="about-body">
              In 1998, master craftsman Raju Vishwakarma set up a modest workshop in Kogilu, Yelahanka 
              with two chisels, a block of Burma Teak, and an unshakeable conviction: that the divine 
              tradition of wood carving must never be surrendered to machines.
            </p>
            <p className="about-body">
              Today, Vishwakarma Wood Carvings is home to 18 master artisans — each inheriting their 
              skill through generations of family tradition. Our studio is not just a workshop. It is a 
              living archive of South India's most sacred carving disciplines: Dravidian, Hoysala, 
              Nāgara, and Kerala temple styles.
            </p>
            <p className="about-body">
              Every piece we make begins with a conversation. We listen to your vision, study the 
              space, understand the spiritual intent — and only then do the chisels begin to move.
            </p>

            <ul className="about-checkmarks" aria-label="Our commitments">
              {[
                'Zero CNC — every detail is by human hand',
                'Ethically sourced Burma Teak & Rosewood',
                'Detailed design approval before any carving begins',
                'Nationwide delivery & professional installation',
              ].map(item => (
                <li key={item} className="about-checkmark-item">
                  <CheckCircle size={17} className="about-check-icon" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div {...fadeUp(0.15)} className="about-story-images">
            <div className="about-story-img-main">
              <img
                src="https://vishwakarmawoodcarvings.com/wp-content/uploads/2025/11/pooja-room-hoysala-style-house-interior-teakwood-vishwakarma-scaled.webp"
                alt="Hoysala-style teak pooja room commissioned by Vishwakarma"
                loading="lazy"
                decoding="async"
                width="600"
                height="750"
                className="about-img"
              />
            </div>
            <div className="about-story-img-side">
              <img
                src="https://vishwakarmawoodcarvings.com/wp-content/uploads/2025/11/belur-style-pooja-room-vishwakarma-768x1024.webp"
                alt="Belur style intricately carved wood panel"
                loading="lazy"
                decoding="async"
                width="400"
                height="500"
                className="about-img"
              />
              <div className="about-story-badge" aria-hidden="true">
                <Users size={20} />
                <span className="about-badge-num">18</span>
                <span className="about-badge-label">Master<br />Artisans</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ══ 4. VALUES ════════════════════════════ */}
      <section className="about-values" aria-label="Our values">
        <motion.div {...fadeUp(0)} className="about-section-header">
          <span className="about-eyebrow about-eyebrow--dark">What We Stand For</span>
          <h2 className="about-section-title">Our Four Pillars</h2>
        </motion.div>
        <div className="about-values-grid">
          {values.map((v, i) => (
            <motion.div key={v.title} {...fadeUp(i * 0.1)} className="about-value-card">
              <div className="about-value-icon" aria-hidden="true">
                <v.icon size={22} />
              </div>
              <h3 className="about-value-title">{v.title}</h3>
              <p className="about-value-desc">{v.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ══ 5. TIMELINE ══════════════════════════ */}
      <section className="about-timeline" aria-label="Our milestones">
        <motion.div {...fadeUp(0)} className="about-section-header">
          <span className="about-eyebrow about-eyebrow--dark">Our Journey</span>
          <h2 className="about-section-title">Milestones in Wood & Time</h2>
        </motion.div>

        <div className="about-timeline-track" role="list">
          {milestones.map((m, i) => (
            <motion.div
              key={m.year}
              {...fadeUp(i * 0.1)}
              className={`about-timeline-item ${i % 2 === 0 ? 'left' : 'right'}`}
              role="listitem"
            >
              <div className="about-timeline-dot" aria-hidden="true" />
              <div className="about-timeline-card">
                <span className="about-timeline-year">{m.year}</span>
                <h3 className="about-timeline-title">{m.title}</h3>
                <p className="about-timeline-desc">{m.desc}</p>
              </div>
            </motion.div>
          ))}
          <div className="about-timeline-line" aria-hidden="true" />
        </div>
      </section>

      {/* ══ 6. GALLERY MOSAIC ════════════════════ */}
      <section className="about-gallery" aria-label="Portfolio highlights">
        <motion.div {...fadeUp(0)} className="about-section-header">
          <span className="about-eyebrow about-eyebrow--dark">Selected Works</span>
          <h2 className="about-section-title">Craftsmanship in Every Frame</h2>
        </motion.div>
        <div className="about-gallery-grid" role="list">
          {galleryImages.map((img, i) => (
            <motion.div
              key={img.src}
              {...fadeUp(i * 0.08)}
              className={`about-gallery-item about-gallery-item--${img.span}`}
              role="listitem"
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                decoding="async"
                className="about-gallery-img"
                width="600"
                height="800"
              />
              <div className="about-gallery-overlay" aria-hidden="true" />
            </motion.div>
          ))}
        </div>
        <motion.div {...fadeUp(0.1)} className="about-gallery-cta">
          <Link to="/gallery" aria-label="View the full gallery">
            <button className="btn-primary">
              View Full Gallery
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </Link>
        </motion.div>
      </section>

      {/* ══ 7. STUDIO CTA BANNER ═════════════════ */}
      <motion.section
        {...fadeUp(0)}
        className="about-cta-banner"
        aria-label="Start your commission"
      >
        <div className="about-cta-text">
          <MapPin size={20} className="about-cta-icon" aria-hidden="true" />
          <div>
            <h2 className="about-cta-title">Visit Our Studio in Bangalore</h2>
            <p className="about-cta-sub">
              No. 3, Maruthi Nagar, Kogilu, Yelahanka — Mon to Sat, 9 AM to 6 PM
            </p>
          </div>
        </div>
        <div className="about-cta-btns">
          <Link to="/contact">
            <button className="btn-white" aria-label="Get in touch with us">
              Get In Touch
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </Link>
          <a
            href="tel:+916361204557"
            className="about-cta-phone"
            aria-label="Call us at +91 6361 204557"
          >
            +91 6361-204557
          </a>
        </div>
      </motion.section>

    </div>
  </motion.div>
);

export default About;
