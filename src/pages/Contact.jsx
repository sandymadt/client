import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, MapPin, Send, CheckCircle, Clock, ChevronDown } from 'lucide-react';

/* ─────────────────────────────────────────────
   Project metadata
───────────────────────────────────────────── */
const projectTypes = [
  "Pooja Mandir / Temple",
  "Entrance / Main Door",
  "Wall Panel / Mural",
  "Statue / Sculpture",
  "Custom Furniture",
  "Restoration Work",
  "General Inquiry",
];

const budgetRanges = [
  "Below ₹50,000",
  "₹50,000 – ₹1,50,000",
  "₹1,50,000 – ₹5,00,000",
  "₹5,00,000 – ₹15,00,000",
  "₹15,00,000+",
  "Prefer not to say",
];

/* ─────────────────────────────────────────────
   Floating label input
───────────────────────────────────────────── */
const FloatingInput = ({ id, label, type = 'text', name, required, autoComplete }) => {
  const [focused, setFocused] = useState(false);
  const [hasValue, setHasValue] = useState(false);
  const lifted = focused || hasValue;

  return (
    <div className="contact-field-wrap">
      <div className={`contact-field${focused ? ' focused' : ''}${hasValue ? ' has-value' : ''}`}>
        <input
          id={id}
          type={type}
          name={name}
          required={required}
          autoComplete={autoComplete}
          aria-required={required || undefined}
          placeholder=" "
          onFocus={() => setFocused(true)}
          onBlur={e => { setFocused(false); setHasValue(e.target.value.length > 0); }}
          onChange={e => setHasValue(e.target.value.length > 0)}
        />
        <label htmlFor={id} className={`contact-label${lifted ? ' lifted' : ''}`}>
          {label}{required && <span className="text-primary" aria-hidden="true"> *</span>}
        </label>
        <span className="contact-line" aria-hidden="true" />
      </div>
    </div>
  );
};

/* ─────────────────────────────────────────────
   Floating label textarea
───────────────────────────────────────────── */
const FloatingTextarea = ({ id, label, name, required, rows = 4 }) => {
  const [focused, setFocused] = useState(false);
  const [hasValue, setHasValue] = useState(false);
  const lifted = focused || hasValue;

  return (
    <div className="contact-field-wrap">
      <div className={`contact-field textarea-field${focused ? ' focused' : ''}${hasValue ? ' has-value' : ''}`}>
        <textarea
          id={id}
          name={name}
          rows={rows}
          required={required}
          aria-required={required || undefined}
          placeholder=" "
          className="contact-textarea"
          onFocus={() => setFocused(true)}
          onBlur={e => { setFocused(false); setHasValue(e.target.value.trim().length > 0); }}
          onChange={e => setHasValue(e.target.value.trim().length > 0)}
        />
        <label htmlFor={id} className={`contact-label${lifted ? ' lifted' : ''}`}>
          {label}{required && <span className="text-primary" aria-hidden="true"> *</span>}
        </label>
        <span className="contact-line" aria-hidden="true" />
      </div>
    </div>
  );
};

/* ─────────────────────────────────────────────
   Dropdown (custom select)
───────────────────────────────────────────── */
const Dropdown = ({ id, label, value, onChange, options, required }) => {
  const [open, setOpen] = useState(false);

  const select = (opt) => { onChange(opt); setOpen(false); };
  const handleKey = (e, opt) => { if (e.key === 'Enter' || e.key === ' ') select(opt); };

  return (
    <div className="contact-field-wrap">
      <label className="contact-select-label" id={`${id}-label`}>
        {label}{required && <span className="text-primary" aria-hidden="true"> *</span>}
      </label>
      <div className="contact-select-wrap">
        <button
          type="button"
          id={id}
          className={`contact-select-btn${open ? ' open' : ''}${value ? ' selected' : ''}`}
          onClick={() => setOpen(o => !o)}
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-labelledby={`${id}-label`}
          aria-required={required || undefined}
        >
          <span>{value || `Select ${label.toLowerCase()}`}</span>
          <ChevronDown size={16} className={`contact-chevron${open ? ' rotated' : ''}`} aria-hidden="true" />
        </button>

        <AnimatePresence>
          {open && (
            <motion.ul
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.15 }}
              className="contact-dropdown"
              role="listbox"
              aria-label={label}
            >
              {options.map(opt => (
                <li
                  key={opt}
                  role="option"
                  tabIndex={0}
                  aria-selected={value === opt}
                  className={`contact-dropdown-item${value === opt ? ' active' : ''}`}
                  onClick={() => select(opt)}
                  onKeyDown={e => handleKey(e, opt)}
                >
                  {opt}
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

/* ─────────────────────────────────────────────
   Contact page
───────────────────────────────────────────── */
const Contact = () => {
  const [submitted, setSubmitted] = useState(false);
  const [projectType, setProjectType] = useState('');
  const [budget, setBudget] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="contact-page"
    >
      {/* ── Page hero banner ── */}
      <div className="contact-header">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="contact-header-inner"
        >
          <span className="contact-eyebrow">Get In Touch</span>
          <h1 className="contact-title">
            Begin Your<br /><em>Commission</em>
          </h1>
          <p className="contact-subtitle">
            Tell us about your vision. Our master artisans will bring it to life —<br />
            one chisel stroke at a time.
          </p>
        </motion.div>
      </div>

      <div className="container mx-auto px-6">
        <div className="contact-grid">

          {/* ── Left – Info panel ── */}
          <motion.aside
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="contact-left"
            role="complementary"
            aria-label="Contact information"
          >
            {/* Studio photo */}
            <div className="contact-studio-img-wrap">
              <img
                src="https://vishwakarmawoodcarvings.com/wp-content/uploads/2025/06/1EFAB4F6-4D07-4D87-A259-8DC276E91557-1-768x960.webp"
                alt="Master artisan hand-carving teak wood at Vishwakarma studio"
                loading="lazy"
                decoding="async"
                width="360"
                height="280"
                className="contact-studio-img"
              />
              <div className="contact-studio-overlay" aria-hidden="true" />
              <div className="contact-studio-badge" aria-hidden="true">
                <span className="contact-badge-num">25+</span>
                <span className="contact-badge-label">Years of<br />Mastery</span>
              </div>
            </div>

            {/* Contact detail rows */}
            <div className="contact-details">
              <a href="tel:+916361204557" className="contact-detail-row" aria-label="Call or WhatsApp us">
                <span className="contact-detail-icon" aria-hidden="true"><Phone size={17} /></span>
                <span>
                  <span className="contact-detail-label">Call / WhatsApp</span>
                  <span className="contact-detail-value">+91 6361-204557</span>
                </span>
              </a>
              <a href="mailto:info@vishwakarmawoodcarvings.com" className="contact-detail-row" aria-label="Send us an email">
                <span className="contact-detail-icon" aria-hidden="true"><Mail size={17} /></span>
                <span>
                  <span className="contact-detail-label">Email</span>
                  <span className="contact-detail-value">info@vishwakarmawoodcarvings.com</span>
                </span>
              </a>
              <div className="contact-detail-row non-link">
                <span className="contact-detail-icon" aria-hidden="true"><MapPin size={17} /></span>
                <address className="not-italic">
                  <span className="contact-detail-label">Studio</span>
                  <span className="contact-detail-value">Kogilu, Yelahanka, Bangalore – 560064</span>
                </address>
              </div>
              <div className="contact-detail-row non-link">
                <span className="contact-detail-icon" aria-hidden="true"><Clock size={17} /></span>
                <span>
                  <span className="contact-detail-label">Working Hours</span>
                  <span className="contact-detail-value">Mon – Sat &nbsp;·&nbsp; 9 AM – 6 PM</span>
                </span>
              </div>
            </div>
          </motion.aside>

          {/* ── Right – Form ── */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="contact-right"
          >
            <AnimatePresence mode="wait">
              {submitted ? (
                /* Success state */
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="contact-success"
                  role="status"
                  aria-live="polite"
                >
                  <div className="contact-success-icon" aria-hidden="true">
                    <CheckCircle size={46} />
                  </div>
                  <h2 className="contact-success-title">Inquiry Received!</h2>
                  <p className="contact-success-msg">
                    Thank you for reaching out. Our artisans will review your project and
                    respond within <strong>1–2 business days</strong>.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="btn-primary"
                    style={{ marginTop: '1.75rem' }}
                    aria-label="Submit another inquiry"
                  >
                    Send Another Inquiry
                  </button>
                </motion.div>
              ) : (
                /* Form */
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="contact-form"
                  onSubmit={handleSubmit}
                  noValidate
                  aria-label="Project inquiry form"
                >
                  <div className="contact-form-header">
                    <h2 className="contact-form-title">Your Project Details</h2>
                    <p className="contact-form-note">
                      Fields marked <span className="text-primary">*</span> are required
                    </p>
                  </div>

                  {/* Name + Phone */}
                  <div className="contact-row">
                    <FloatingInput id="c-name"  label="Full Name"         name="name"  required autoComplete="name" />
                    <FloatingInput id="c-phone" label="Phone / WhatsApp"  type="tel"   name="phone" autoComplete="tel" />
                  </div>

                  {/* Email */}
                  <FloatingInput id="c-email" label="Email Address" type="email" name="email" required autoComplete="email" />

                  {/* Project type + Budget */}
                  <div className="contact-row">
                    <Dropdown
                      id="c-project"
                      label="Project Type"
                      value={projectType}
                      onChange={setProjectType}
                      options={projectTypes}
                      required
                    />
                    <Dropdown
                      id="c-budget"
                      label="Budget Range"
                      value={budget}
                      onChange={setBudget}
                      options={budgetRanges}
                    />
                  </div>

                  {/* Message */}
                  <FloatingTextarea
                    id="c-message"
                    label="Describe your vision / project details"
                    name="message"
                    required
                    rows={4}
                  />

                  {/* Submit */}
                  <div className="contact-submit-row">
                    <button
                      type="submit"
                      className="contact-submit-btn"
                      aria-label="Submit your project inquiry"
                    >
                      <span>Send Inquiry</span>
                      <span className="contact-submit-icon" aria-hidden="true">
                        <Send size={16} />
                      </span>
                    </button>
                    <p className="contact-privacy-note">
                      🔒 Your details are private and will never be shared.
                    </p>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>

        </div>
      </div>
    </motion.div>
  );
};

export default Contact;
