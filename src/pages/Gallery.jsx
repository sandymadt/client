import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, ZoomIn, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

/* ─────────────────────────────────────────────
   Gallery data — 16 items across 5 categories
───────────────────────────────────────────── */
const categories = ['All', 'Pooja Temples', 'Entrances', 'Wall Panels', 'Furniture', 'Statues'];

const allItems = [
  {
    id: 1,
    category: 'Pooja Temples',
    title: 'Royal Gopuram Mandir',
    desc: 'A grand Hoysala-style pooja room featuring multi-tier gopuram, lathe-turned pillars, and full Ashtalakshmi panel carvings in premium Burma Teak.',
    image: 'https://vishwakarmawoodcarvings.com/wp-content/uploads/2025/11/handcrafted-pooja-room-vishwakarma-1-scaled.webp',
    alt: 'Grand Royal Gopuram Mandir in Burma Teak by Vishwakarma Wood Carvings',
    size: 'tall',
  },
  {
    id: 2,
    category: 'Entrances',
    title: 'Lotus Floral Entrance Door',
    desc: 'Double-panel teak entrance door with deeply carved lotus medallions, kirtimukha guardians, and a hand-polished tung oil finish.',
    image: 'https://vishwakarmawoodcarvings.com/wp-content/uploads/2025/11/entrance-door-floral-design-vishwakarma-scaled.webp',
    alt: 'Handcrafted teak entrance door with floral lotus carvings',
    size: 'normal',
  },
  {
    id: 3,
    category: 'Wall Panels',
    title: 'Ganesha Pooja Room Panel',
    desc: 'A devotional wall panel featuring Lord Ganesha flanked by intricate floral scrollwork, designed as a sacred focal point for the pooja alcove.',
    image: 'https://vishwakarmawoodcarvings.com/wp-content/uploads/2025/11/ganesha-pooja-room-wood-carving-vishwakarma-scaled.webp',
    alt: 'Hand-carved Ganesha devotional wall panel in teak',
    size: 'normal',
  },
  {
    id: 4,
    category: 'Pooja Temples',
    title: 'Hoysala Interior Pooja Room',
    desc: 'Full interior pooja room installation featuring Hoysala-style star-shaped platform, lathe columns, and a full-length carved backdrop in aged Rosewood.',
    image: 'https://vishwakarmawoodcarvings.com/wp-content/uploads/2025/11/pooja-room-hoysala-style-house-interior-teakwood-vishwakarma-scaled.webp',
    alt: 'Hoysala-style interior pooja room in teakwood',
    size: 'wide',
  },
  {
    id: 5,
    category: 'Pooja Temples',
    title: 'Belur-Style Mandir',
    desc: 'Inspired by the world-famous Belur Chennakeshava Temple, every pillar, cornice, and frieze panel is replicated faithfully in premium Honne wood.',
    image: 'https://vishwakarmawoodcarvings.com/wp-content/uploads/2025/11/belur-style-pooja-room-vishwakarma-768x1024.webp',
    alt: 'Belur Chennakeshava style handcrafted wood mandir',
    size: 'tall',
  },
  {
    id: 6,
    category: 'Entrances',
    title: 'Traditional Home Entry Door',
    desc: 'A classic South Indian home entry door with auspicious Kalash topping, elephant guardians at the base, and deep relief floral borders.',
    image: 'https://vishwakarmawoodcarvings.com/wp-content/uploads/2025/11/home-entry-wood-door-vishwakarma-768x1024.webp',
    alt: 'Traditional South Indian carved teak home entry door',
    size: 'normal',
  },
  {
    id: 7,
    category: 'Pooja Temples',
    title: 'Ganesha Console Mandir',
    desc: 'Compact yet intricate console-mounted mandir with a Ganesha central carving, flanked by two carved peacock pilasters, finished in natural lacquer.',
    image: 'https://vishwakarmawoodcarvings.com/wp-content/uploads/2025/11/ganesha-pooja-room-wood-carving-vishwakarma-scaled.webp',
    alt: 'Console mandir with Ganesha carving by Vishwakarma',
    size: 'normal',
  },
  {
    id: 8,
    category: 'Wall Panels',
    title: 'Navarasa Frieze Panel',
    desc: 'A 6-foot long continuous frieze panel depicting the nine emotions (Navarasa) through classical Bharatanatyam dancer forms — carved in Rosewood.',
    image: 'https://vishwakarmawoodcarvings.com/wp-content/uploads/2025/11/entrance-door-floral-design-vishwakarma-scaled.webp',
    alt: 'Navarasa Bharatanatyam dancer frieze panel in rosewood',
    size: 'wide',
  },
  {
    id: 9,
    category: 'Entrances',
    title: 'Arched Pooja Room Entry',
    desc: 'An arched entrance surround for a dedicated pooja room — featuring a full Torana arch with hanging lamp brackets and Kirtimukha finials.',
    image: 'https://vishwakarmawoodcarvings.com/wp-content/uploads/2025/11/home-entry-wood-door-vishwakarma-768x1024.webp',
    alt: 'Carved arched torana entrance to pooja room in teak',
    size: 'tall',
  },
  {
    id: 10,
    category: 'Pooja Temples',
    title: 'Dravidian-Style Mandir',
    desc: 'A rare commission replicating the Dravidian vimana style — tiered pyramid roof, intricately carved gods in niches, and a sanctum with brass lamp hooks.',
    image: 'https://vishwakarmawoodcarvings.com/wp-content/uploads/2025/11/handcrafted-pooja-room-vishwakarma-1-scaled.webp',
    alt: 'Dravidian-style tiered mandir with niches and lamp hooks',
    size: 'normal',
  },
  {
    id: 11,
    category: 'Furniture',
    title: 'Carved Jharokha Headboard',
    desc: 'A palatial Rajasthani-inspired Jharokha-style headboard carved in Burma Teak — featuring lattice work, floral scroll pilasters, and a central peacock motif.',
    image: 'https://vishwakarmawoodcarvings.com/wp-content/uploads/2025/11/belur-style-pooja-room-vishwakarma-768x1024.webp',
    alt: 'Rajasthani jharokha-style carved teak headboard',
    size: 'normal',
  },
  {
    id: 12,
    category: 'Wall Panels',
    title: 'Lakshmi Ashta Panel',
    desc: 'An eight-form Ashtalakshmi panel depicting each form of the goddess, set in individual arched niches with a lotus surround — ideal above a mandir.',
    image: 'https://vishwakarmawoodcarvings.com/wp-content/uploads/2025/11/pooja-room-hoysala-style-house-interior-teakwood-vishwakarma-scaled.webp',
    alt: 'Ashtalakshmi eight-form carved teak devotional wall panel',
    size: 'normal',
  },
];

/* ─────────────────────────────────────────────
   Lightbox
───────────────────────────────────────────── */
const Lightbox = ({ items, index, onClose, onPrev, onNext }) => {
  const item = items[index];

  useEffect(() => {
    const handle = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    document.addEventListener('keydown', handle);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handle);
      document.body.style.overflow = '';
    };
  }, [onClose, onPrev, onNext]);

  return (
    <motion.div
      className="gallery-lightbox"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      role="dialog"
      aria-modal="true"
      aria-label={`Viewing: ${item.title}`}
      onClick={onClose}
    >
      {/* Close */}
      <button
        className="gallery-lb-close"
        onClick={onClose}
        aria-label="Close lightbox"
      >
        <X size={22} />
      </button>

      {/* Counter */}
      <div className="gallery-lb-counter" aria-live="polite">
        {index + 1} / {items.length}
      </div>

      {/* Image + info panel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={item.id}
          className="gallery-lb-inner"
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.97 }}
          transition={{ duration: 0.25 }}
          onClick={e => e.stopPropagation()}
        >
          <div className="gallery-lb-img-wrap">
            <img
              src={item.image}
              alt={item.alt}
              className="gallery-lb-img"
              loading="eager"
              decoding="async"
            />
          </div>
          <div className="gallery-lb-info">
            <span className="gallery-lb-cat">{item.category}</span>
            <h2 className="gallery-lb-title">{item.title}</h2>
            <p className="gallery-lb-desc">{item.desc}</p>
            <Link to="/contact" onClick={onClose}>
              <button className="btn-primary gallery-lb-btn" aria-label="Inquire about this piece">
                Inquire About This Piece
                <ArrowRight size={14} aria-hidden="true" />
              </button>
            </Link>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Prev */}
      <button
        className="gallery-lb-nav gallery-lb-nav--prev"
        onClick={e => { e.stopPropagation(); onPrev(); }}
        disabled={index === 0}
        aria-label="Previous image"
      >
        <ChevronLeft size={26} />
      </button>

      {/* Next */}
      <button
        className="gallery-lb-nav gallery-lb-nav--next"
        onClick={e => { e.stopPropagation(); onNext(); }}
        disabled={index === items.length - 1}
        aria-label="Next image"
      >
        <ChevronRight size={26} />
      </button>
    </motion.div>
  );
};

/* ─────────────────────────────────────────────
   Gallery Card
───────────────────────────────────────────── */
const GalleryCard = ({ item, index, onOpen }) => (
  <motion.article
    layout
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, scale: 0.96 }}
    transition={{ duration: 0.35, delay: index * 0.05 }}
    className={`gallery-card gallery-card--${item.size}`}
    aria-label={`${item.title} – ${item.category}`}
    onClick={() => onOpen(index)}
    role="button"
    tabIndex={0}
    onKeyDown={e => e.key === 'Enter' && onOpen(index)}
  >
    <img
      src={item.image}
      alt={item.alt}
      className="gallery-card-img"
      loading={index < 4 ? 'eager' : 'lazy'}
      decoding="async"
      width="600"
      height="800"
    />
    <div className="gallery-card-overlay" aria-hidden="true" />
    <div className="gallery-card-zoom" aria-hidden="true">
      <ZoomIn size={20} />
    </div>
    <div className="gallery-card-info">
      <span className="gallery-card-cat">{item.category}</span>
      <h2 className="gallery-card-title">{item.title}</h2>
    </div>
  </motion.article>
);

/* ─────────────────────────────────────────────
   Gallery Page
───────────────────────────────────────────── */
const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const filtered = activeCategory === 'All'
    ? allItems
    : allItems.filter(p => p.category === activeCategory);

  const openLightbox = useCallback((idx) => setLightboxIdx(idx), []);
  const closeLightbox = useCallback(() => setLightboxIdx(null), []);
  const prevItem = useCallback(() => setLightboxIdx(i => Math.max(0, i - 1)), []);
  const nextItem = useCallback(() => setLightboxIdx(i => Math.min(filtered.length - 1, i + 1)), [filtered.length]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="gallery-page"
    >
      {/* ── Hero header ── */}
      <div className="gallery-header">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="gallery-header-inner"
        >
          <span className="gallery-eyebrow">The Collection</span>
          <h1 className="gallery-hero-title">
            Works of<br /><em>Timeless Craft</em>
          </h1>
          <p className="gallery-hero-sub">
            Every piece a testament to skill, tradition, and devotion — handcrafted in teak, rosewood, and honne.
          </p>
        </motion.div>
      </div>

      <div className="container mx-auto px-6">

        {/* ── Filters ── */}
        <div className="gallery-filters-row" role="group" aria-label="Filter gallery by category">
          {categories.map(cat => {
            const count = cat === 'All' ? allItems.length : allItems.filter(i => i.category === cat).length;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                aria-pressed={activeCategory === cat}
                className={`gallery-filter-btn ${activeCategory === cat ? 'gallery-filter-btn--active' : ''}`}
              >
                {cat}
                <span className="gallery-filter-count" aria-hidden="true">{count}</span>
              </button>
            );
          })}
        </div>

        {/* ── Results count ── */}
        <div className="gallery-results-bar" aria-live="polite">
          <span>{filtered.length} {filtered.length === 1 ? 'piece' : 'pieces'}{activeCategory !== 'All' ? ` in ${activeCategory}` : ''}</span>
        </div>

        {/* ── Masonry grid ── */}
        <div
          className="gallery-grid"
          role="list"
          aria-label="Gallery of handcrafted wood carvings"
        >
          <AnimatePresence>
            {filtered.map((item, i) => (
              <GalleryCard
                key={item.id}
                item={item}
                index={i}
                onOpen={openLightbox}
              />
            ))}
          </AnimatePresence>
        </div>

        {/* ── CTA ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="gallery-cta"
        >
          <div className="gallery-cta-text">
            <h2 className="gallery-cta-title">Commission Your Own Masterpiece</h2>
            <p className="gallery-cta-sub">
              Each piece in our gallery was born from a client's vision. Yours can be next.
            </p>
          </div>
          <Link to="/contact">
            <button className="btn-white" aria-label="Start your commission">
              Begin a Commission
              <ArrowRight size={15} aria-hidden="true" />
            </button>
          </Link>
        </motion.div>

      </div>

      {/* ── Lightbox ── */}
      <AnimatePresence>
        {lightboxIdx !== null && (
          <Lightbox
            items={filtered}
            index={lightboxIdx}
            onClose={closeLightbox}
            onPrev={prevItem}
            onNext={nextItem}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default Gallery;
