import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Clock, Tag, Send } from 'lucide-react';
import { Link } from 'react-router-dom';

/* ─────────────────────────────────────────────
   Blog post data
───────────────────────────────────────────── */
const allPosts = [
  {
    slug: 'cnc-vs-hand-carving',
    category: 'Technique',
    featured: true,
    title: 'CNC Machine Work vs Hand Carving: Which is Best?',
    excerpt:
      'In an era of mass production, we explore why traditional hand-carved art holds far more value, soul, and longevity compared to modern machine-made alternatives. A deep dive into craft versus convenience.',
    image: 'https://vishwakarmawoodcarvings.com/wp-content/uploads/2025/11/CNC-Vs-Hand-Work-vishwakarma.webp',
    imageAlt: 'Comparison of CNC machine carving versus traditional hand carving by Vishwakarma artisans',
    readTime: '6 min read',
    date: 'November 2025',
  },
  {
    slug: 'south-indian-door-motifs',
    category: 'Tradition',
    featured: false,
    title: 'The Sacred Geometry of South Indian Door Motifs',
    excerpt:
      'Understanding the deep symbolism behind the lotus, the kalash, and guardian figures carved into temple and home entrances across South India.',
    image: 'https://vishwakarmawoodcarvings.com/wp-content/uploads/2025/11/main-door-wood-carving-vishwakarma-768x1024.webp',
    imageAlt: 'Intricate South Indian wood carved door with traditional motifs',
    readTime: '5 min read',
    date: 'November 2025',
  },
  {
    slug: 'choosing-teak-vs-rosewood',
    category: 'Materials',
    featured: false,
    title: 'Teak vs Rosewood: Choosing the Right Wood for Your Carving',
    excerpt:
      'Burma Teak and Rosewood both carry centuries of heritage, but each has distinct properties. We help you decide which wood is ideal for mandirs, doors, and decorative carvings.',
    image: 'https://vishwakarmawoodcarvings.com/wp-content/uploads/2025/11/handcrafted-pooja-room-vishwakarma-1-scaled.webp',
    imageAlt: 'Handcrafted teak pooja room interior by Vishwakarma Wood Carvings',
    readTime: '4 min read',
    date: 'October 2025',
  },
  {
    slug: 'hoysala-style-carvings',
    category: 'Heritage',
    featured: false,
    title: 'The Hoysala Legacy: How a 900-Year-Old Style Lives in Modern Homes',
    excerpt:
      'The intricate star-shaped platforms, endless friezes, and lathe-turned pillars of the Hoysala temples continue to inspire our finest residential commissions today.',
    image: 'https://vishwakarmawoodcarvings.com/wp-content/uploads/2025/11/belur-style-pooja-room-vishwakarma-768x1024.webp',
    imageAlt: 'Hoysala-style handcrafted wood carving pooja room',
    readTime: '7 min read',
    date: 'October 2025',
  },
  {
    slug: 'caring-for-wood-carvings',
    category: 'Care & Maintenance',
    featured: false,
    title: 'How to Care for Your Handcrafted Wood Carving',
    excerpt:
      'A handcrafted teak piece is a lifetime investment. Learn how to clean, oil, and protect your carving from humidity, dust, and seasonal changes to ensure it lasts generations.',
    image: 'https://vishwakarmawoodcarvings.com/wp-content/uploads/2025/11/pooja-room-hoysala-style-house-interior-teakwood-vishwakarma-scaled.webp',
    imageAlt: 'Close up of handcrafted teak wood pooja room interior',
    readTime: '4 min read',
    date: 'September 2025',
  },
  {
    slug: 'entrance-door-vastu',
    category: 'Tradition',
    featured: false,
    title: 'Vastu Shastra and Your Main Door: What the Scriptures Say',
    excerpt:
      'According to ancient Vastu principles, the entrance door is the mouth of a home — the gateway through which energy flows. Here is what to consider when commissioning a carved entrance.',
    image: 'https://vishwakarmawoodcarvings.com/wp-content/uploads/2025/11/home-entry-wood-door-vishwakarma-768x1024.webp',
    imageAlt: 'Hand-carved teak entrance door with traditional Vastu motifs',
    readTime: '5 min read',
    date: 'September 2025',
  },
];

const categories = ['All', ...Array.from(new Set(allPosts.map(p => p.category)))];

/* ─────────────────────────────────────────────
   Category badge colour map
───────────────────────────────────────────── */
const categoryColour = {
  Technique: '#8B4513',
  Tradition: '#5a6e3f',
  Materials: '#3a5a6e',
  Heritage: '#6e3a5a',
  'Care & Maintenance': '#6e5a3a',
};

/* ─────────────────────────────────────────────
   Post card component
───────────────────────────────────────────── */
const PostCard = ({ post, index, featured = false }) => (
  <motion.article
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, scale: 0.97 }}
    transition={{ duration: 0.35, delay: index * 0.06 }}
    layout
    className={`blog-card ${featured ? 'blog-card--featured' : ''}`}
    aria-label={post.title}
  >
    <div className="blog-card-img-wrap">
      <img
        src={post.image}
        alt={post.imageAlt}
        className="blog-card-img"
        loading={index < 2 ? 'eager' : 'lazy'}
        decoding="async"
        width="800"
        height={featured ? 480 : 320}
      />
      <div className="blog-card-overlay" aria-hidden="true" />
      {/* Category chip over image */}
      <span
        className="blog-card-cat"
        style={{ '--cat-color': categoryColour[post.category] || '#8B4513' }}
        aria-label={`Category: ${post.category}`}
      >
        <Tag size={11} aria-hidden="true" />
        {post.category}
      </span>
    </div>

    <div className="blog-card-body">
      <div className="blog-card-meta">
        <span className="blog-card-date">{post.date}</span>
        <span className="blog-card-sep" aria-hidden="true">·</span>
        <span className="blog-card-time">
          <Clock size={12} aria-hidden="true" />
          {post.readTime}
        </span>
      </div>

      <h2 className="blog-card-title">{post.title}</h2>
      <p className="blog-card-excerpt">{post.excerpt}</p>

      <button
        className="blog-card-cta"
        aria-label={`Read article: ${post.title}`}
      >
        Read Article
        <ArrowRight size={14} className="blog-card-arrow" aria-hidden="true" />
      </button>
    </div>
  </motion.article>
);

/* ─────────────────────────────────────────────
   Blog Page
───────────────────────────────────────────── */
const Blog = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const featuredPost = allPosts.find(p => p.featured);
  const regularPosts = useMemo(() => {
    const pool = allPosts.filter(p => !p.featured);
    if (activeCategory === 'All') return pool;
    return pool.filter(p => p.category === activeCategory);
  }, [activeCategory]);

  const showFeatured = activeCategory === 'All';

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="blog-page"
    >
      {/* ── Hero header ── */}
      <div className="blog-header">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="blog-header-inner"
        >
          <span className="blog-eyebrow">Craft Insights</span>
          <h1 className="blog-title">
            The Wood<br /><em>Carving Journal</em>
          </h1>
          <p className="blog-subtitle">
            Stories, techniques, and wisdom from our master artisans — preserving the knowledge of generations.
          </p>
        </motion.div>
      </div>

      <div className="container mx-auto px-6">

        {/* ── Category filter ── */}
        <div
          className="blog-filters"
          role="group"
          aria-label="Filter posts by category"
        >
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              aria-pressed={activeCategory === cat}
              className={`blog-filter-btn ${activeCategory === cat ? 'blog-filter-btn--active' : ''}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* ── Featured post (full-width) ── */}
        <AnimatePresence mode="wait">
          {showFeatured && featuredPost && (
            <motion.div
              key="featured"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="blog-featured-wrap"
            >
              <div className="blog-featured-label" aria-label="Featured article">
                <span className="blog-featured-dot" aria-hidden="true" />
                Featured
              </div>
              <PostCard post={featuredPost} index={0} featured />
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Regular posts grid ── */}
        <div className="blog-grid" role="list" aria-label="Blog articles">
          <AnimatePresence>
            {regularPosts.length > 0 ? (
              regularPosts.map((post, i) => (
                <PostCard
                  key={post.slug}
                  post={post}
                  index={i}
                />
              ))
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="blog-empty"
                role="status"
              >
                <span className="blog-empty-icon" aria-hidden="true">📖</span>
                <p className="blog-empty-title">No articles in this category yet</p>
                <button
                  className="faq-inline-btn"
                  onClick={() => setActiveCategory('All')}
                  aria-label="Show all articles"
                >
                  Show all articles
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* ── Newsletter signup ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="blog-newsletter"
        >
          <div className="blog-newsletter-text">
            <h2 className="blog-newsletter-title">Don't miss a story</h2>
            <p className="blog-newsletter-sub">
              Get new articles on craft, tradition, and artisan techniques delivered straight to your inbox.
            </p>
          </div>
          <form
            className="blog-newsletter-form"
            onSubmit={e => e.preventDefault()}
            aria-label="Newsletter signup"
          >
            <label htmlFor="blog-email" className="sr-only">Your email address</label>
            <input
              id="blog-email"
              type="email"
              required
              placeholder="Your email address"
              autoComplete="email"
              className="blog-newsletter-input"
              aria-label="Email address"
            />
            <button
              type="submit"
              className="blog-newsletter-btn"
              aria-label="Subscribe to newsletter"
            >
              Subscribe
              <Send size={15} aria-hidden="true" />
            </button>
          </form>
        </motion.div>

      </div>
    </motion.div>
  );
};

export default Blog;
