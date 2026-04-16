import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Search, Phone, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

/* ─────────────────────────────────────────────
   FAQ Data — categorised
───────────────────────────────────────────── */
const categories = ['All', 'Craft & Materials', 'Orders & Pricing', 'Delivery & Installation', 'Customisation'];

const faqs = [
  /* Craft & Materials */
  {
    category: 'Craft & Materials',
    q: 'Do you use CNC machines for any of your carvings?',
    a: 'Absolutely not. Every piece that leaves our studio is entirely handcrafted by master artisans using traditional chisels, gouges, and mallets. This ensures each creation carries a unique character and depth of soul that no machine can replicate. Our commitment to hand-carving is one of our founding principles.',
  },
  {
    category: 'Craft & Materials',
    q: 'What types of wood do you work with?',
    a: 'We primarily work with premium-grade Burma Teak, Honne, and Rosewood — chosen for their exceptional grain, durability, and natural resonance for intricate carvings. The specific wood is selected in consultation with you based on the intended use, climate conditions, and your aesthetic preference.',
  },
  {
    category: 'Craft & Materials',
    q: 'Are your wood sources sustainable and ethically sourced?',
    a: 'Yes. We source our timber from certified, government-approved suppliers and prioritise ethically harvested wood. We are conscious of our environmental impact and only acquire timber from managed forests, ensuring we are not contributing to deforestation.',
  },
  {
    category: 'Craft & Materials',
    q: 'How long does it take for a piece to be carved?',
    a: 'Timeline depends on the complexity and size of the work. A small decorative panel may take 2–4 weeks, while a full pooja mandir or large entrance door can take 3–6 months of dedicated artisan time. We provide a clear timeline estimate during the initial consultation.',
  },
  {
    category: 'Craft & Materials',
    q: 'What finish do you apply to the wood?',
    a: 'We use traditional natural oil finishes and lacquers that enhance the wood\'s inherent beauty without masking its natural grain. The type of finish is selected based on the placement of the piece — indoor vs. outdoor, humid vs. dry environments — to ensure long-term protection.',
  },

  /* Orders & Pricing */
  {
    category: 'Orders & Pricing',
    q: 'How do I place an order or commission a piece?',
    a: 'You can begin by submitting an inquiry through our Contact page or calling us directly on +91 6361-204557. Our team will schedule a consultation call to understand your vision, dimensions, and requirements. From there, we prepare a design concept and detailed quote.',
  },
  {
    category: 'Orders & Pricing',
    q: 'What is the minimum order value?',
    a: 'Due to the intensive hand-craftsmanship involved, our work generally starts from ₹30,000 for smaller decorative pieces. Mandirs, large doors, and bespoke installations are quoted individually based on design complexity and material selection.',
  },
  {
    category: 'Orders & Pricing',
    q: 'Do you require an advance payment?',
    a: 'Yes. We require a 50% advance at the time of order confirmation, which covers material procurement and initial design work. The remaining 50% is due before dispatch or during installation, with flexibility available for larger orders.',
  },
  {
    category: 'Orders & Pricing',
    q: 'Do you offer any warranty on your work?',
    a: 'We stand fully behind the quality of our craftsmanship. All handcrafted pieces are covered by a 1-year warranty against any defects in workmanship or material. We also offer guidance on care and maintenance to ensure your piece lasts generations.',
  },

  /* Delivery & Installation */
  {
    category: 'Delivery & Installation',
    q: 'Do you deliver and install across India?',
    a: 'Yes. We ship to all major cities across India using specialist art-freight packaging with foam-cushioned crates to protect every detail. For large-format pieces such as full mandirs and entrance doors, our professional installation team can travel on-site to ensure safe and correct fitting.',
  },
  {
    category: 'Delivery & Installation',
    q: 'Do you ship or install internationally?',
    a: 'Yes, we have fulfilled commissions in the UAE, USA, UK, Singapore, and Australia. International orders require additional lead time for customs documentation and air/sea freight arrangements. Contact us directly to discuss international shipping options.',
  },
  {
    category: 'Delivery & Installation',
    q: 'How is the carving packaged for transport?',
    a: 'Each piece is individually wrapped in acid-free tissue and soft cloth, then secured within custom foam-lined wooden crates. For especially fragile or large works, we use dual-layer crating with vibration-absorbing pads. The packaging is specifically designed for our work and ensures zero damage during transit.',
  },

  /* Customisation */
  {
    category: 'Customisation',
    q: 'Can I request a fully custom design?',
    a: 'Customisation is at the heart of what we do. We work closely with you from the initial concept sketch through to final installation. You can bring us your own design, reference images, or simply your idea — and our artisans will translate it into wood with exact precision.',
  },
  {
    category: 'Customisation',
    q: 'Can you replicate designs from temples or historical references?',
    a: 'Yes. Many of our commissions are inspired by specific temple styles — Hoysala, Dravidian, Nāgara — or by motifs and sculptures our clients have admired. We study reference materials carefully and ensure our rendition is faithful to the original style while meeting your spatial requirements.',
  },
  {
    category: 'Customisation',
    q: 'Can I request changes during the carving process?',
    a: 'Minor modifications can be accommodated early in the carving process. Once carving has progressed significantly, structural changes become difficult. This is why we invest heavily in the design approval stage — providing detailed drawings and 3D mockups before any wood is touched — to avoid changes mid-process.',
  },
];

/* ─────────────────────────────────────────────
   Single accordion item
───────────────────────────────────────────── */
const AccordionItem = ({ faq, index, isOpen, onToggle }) => (
  <motion.div
    initial={{ opacity: 0, y: 16 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.35, delay: index * 0.04 }}
    className={`faq-item ${isOpen ? 'faq-item--open' : ''}`}
  >
    <button
      className="faq-question"
      onClick={onToggle}
      aria-expanded={isOpen}
      aria-controls={`faq-answer-${index}`}
      id={`faq-btn-${index}`}
    >
      <span className="faq-q-num" aria-hidden="true">
        {String(index + 1).padStart(2, '0')}
      </span>
      <span className="faq-q-text">{faq.q}</span>
      <span className={`faq-chevron ${isOpen ? 'faq-chevron--open' : ''}`} aria-hidden="true">
        <ChevronDown size={20} />
      </span>
    </button>

    <AnimatePresence initial={false}>
      {isOpen && (
        <motion.div
          id={`faq-answer-${index}`}
          role="region"
          aria-labelledby={`faq-btn-${index}`}
          key="answer"
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.32, ease: [0.4, 0, 0.2, 1] }}
          style={{ overflow: 'hidden' }}
        >
          <div className="faq-answer">
            <p>{faq.a}</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  </motion.div>
);

/* ─────────────────────────────────────────────
   FAQ Page
───────────────────────────────────────────── */
const FAQ = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [openIndex, setOpenIndex] = useState(null);
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    const byCategory = activeCategory === 'All' ? faqs : faqs.filter(f => f.category === activeCategory);
    if (!search.trim()) return byCategory;
    const q = search.toLowerCase();
    return byCategory.filter(f => f.q.toLowerCase().includes(q) || f.a.toLowerCase().includes(q));
  }, [activeCategory, search]);

  const handleToggle = (idx) => setOpenIndex(prev => prev === idx ? null : idx);
  const handleCategory = (cat) => { setActiveCategory(cat); setOpenIndex(null); };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="faq-page"
    >
      {/* ── Hero header ── */}
      <div className="faq-header">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="faq-header-inner"
        >
          <span className="faq-eyebrow">Knowledge Centre</span>
          <h1 className="faq-title">
            Frequently Asked<br /><em>Questions</em>
          </h1>
          <p className="faq-subtitle">
            Everything you need to know about our craft, materials, and process.
          </p>

          {/* Search bar */}
          <div className="faq-search-wrap" role="search">
            <Search size={18} className="faq-search-icon" aria-hidden="true" />
            <input
              type="search"
              className="faq-search"
              placeholder="Search questions…"
              value={search}
              onChange={e => { setSearch(e.target.value); setOpenIndex(null); }}
              aria-label="Search frequently asked questions"
            />
          </div>
        </motion.div>
      </div>

      <div className="container mx-auto px-6">
        <div className="faq-layout">

          {/* ── Sidebar filters ── */}
          <aside className="faq-sidebar" aria-label="FAQ categories">

            {/* Still need help? */}
            <div className="faq-help-card">
              <p className="faq-help-title">Still have questions?</p>
              <p className="faq-help-text">Our artisans are happy to answer anything.</p>
              <a href="tel:+916361204557" className="faq-help-btn" aria-label="Call us">
                <Phone size={15} aria-hidden="true" />
                Call Us
              </a>
              <Link to="/contact" className="faq-help-btn faq-help-btn--ghost" aria-label="Send a message">
                <MessageCircle size={15} aria-hidden="true" />
                Send a Message
              </Link>
            </div>
          </aside>

          {/* ── Accordion list ── */}
          <main className="faq-main">

            {/* Results status */}
            <div className="faq-results-bar" aria-live="polite">
              <span className="faq-results-count">
                {filtered.length} {filtered.length === 1 ? 'question' : 'questions'}
                {search && ` for "${search}"`}
              </span>
              {search && (
                <button
                  className="faq-clear-btn"
                  onClick={() => { setSearch(''); setOpenIndex(null); }}
                  aria-label="Clear search"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Accordion */}
            {filtered.length > 0 ? (
              <dl className="faq-list">
                {filtered.map((faq, i) => (
                  <AccordionItem
                    key={`${faq.category}-${i}`}
                    faq={faq}
                    index={i}
                    isOpen={openIndex === i}
                    onToggle={() => handleToggle(i)}
                  />
                ))}
              </dl>
            ) : (
              <div className="faq-empty" aria-live="polite">
                <span className="faq-empty-icon" aria-hidden="true">🔍</span>
                <p className="faq-empty-title">No results found</p>
                <p className="faq-empty-sub">
                  Try a different search term or{' '}
                  <button className="faq-inline-btn" onClick={() => { setSearch(''); setActiveCategory('All'); }}>
                    clear all filters
                  </button>
                  .
                </p>
              </div>
            )}
          </main>
        </div>

        {/* ── Bottom CTA banner ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="faq-cta"
        >
          <div className="faq-cta-text">
            <h2 className="faq-cta-title">Ready to start your commission?</h2>
            <p className="faq-cta-sub">
              Tell us about your vision — our master artisans are waiting to bring it to life.
            </p>
          </div>
          <Link to="/contact" aria-label="Go to the contact page to start your commission">
            <button className="btn-white">Begin Your Commission</button>
          </Link>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default FAQ;
