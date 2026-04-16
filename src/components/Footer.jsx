import React from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const handleNewsletter = (e) => {
    e.preventDefault();
  };

  return (
    <footer className="bg-[#FAF9F6] pt-10 pb-6 border-t border-gray-100" role="contentinfo" aria-label="Site footer">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">

          {/* Brand Col */}
          <div className="lg:col-span-1">
            <Link to="/" className="inline-flex items-center flex-wrap gap-2 mb-4" aria-label="Vishwakarma Wood Carvings – Home">
                <img src="public/logo.png" alt="Vishwakarma Wood Carvings" className="footer-logo" />
                <span className="footer-brand-text">Vishwakarma Wood Carvings</span>
            </Link>
            <p className="text-text-muted mb-4 text-sm leading-relaxed">
              Preserving the divine heritage of traditional wood carving since 1998.
              Each piece is a testament to the skill and spirit of our artisans.
            </p>
            <div className="flex flex-wrap gap-3" aria-label="Social media links">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow us on Instagram"
                className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all"
              >
                <span className="text-[10px] font-bold uppercase tracking-[0.2em]" aria-hidden="true">IG</span>
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow us on Facebook"
                className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all"
              >
                <span className="text-[10px] font-bold uppercase tracking-[0.2em]" aria-hidden="true">FB</span>
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Watch us on YouTube"
                className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all"
              >
                <span className="text-[10px] font-bold uppercase tracking-[0.2em]" aria-hidden="true">YT</span>
              </a>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h2 className="text-primary font-bold uppercase tracking-widest text-xs mb-4">Our Studio</h2>
            <address className="not-italic">
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <MapPin className="text-accent shrink-0 mt-0.5" size={18} aria-hidden="true" />
                  <span className="text-text-muted text-sm">
                    No - 3, Maruthi Nagar, Kogilu,<br />
                    Yelahanka, Bangalore – 560064
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="text-accent shrink-0" size={18} aria-hidden="true" />
                  <a href="tel:+916361204557" className="text-text-muted text-sm hover:text-primary transition-colors">
                    +91 6361-204557
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="text-accent shrink-0" size={18} aria-hidden="true" />
                  <a href="mailto:info@vishwakarmawoodcarvings.com" className="text-text-muted text-sm hover:text-primary transition-colors break-all">
                    info@vishwakarmawoodcarvings.com
                  </a>
                </li>
              </ul>
            </address>
          </div>

          {/* Newsletter / Inquiry */}
          <div>
            <h2 className="text-primary font-bold uppercase tracking-widest text-xs mb-4">Inquiries</h2>
            <p className="text-text-muted text-sm mb-4 leading-relaxed">
              Stay updated on our latest creations and exhibition alerts.
            </p>
            <form onSubmit={handleNewsletter} aria-label="Newsletter signup">
              <label htmlFor="footer-email" className="sr-only">Your email address</label>
              <div className="flex gap-2">
                <input
                  id="footer-email"
                  type="email"
                  name="email"
                  required
                  placeholder="Your Email"
                  autoComplete="email"
                  aria-label="Email address for newsletter"
                  className="flex-grow bg-white border border-gray-200 py-3 px-6 rounded-full text-sm outline-none focus:border-primary transition-colors min-w-0"
                />
                <button
                  type="submit"
                  className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center hover:scale-105 transition-transform shrink-0"
                  aria-label="Subscribe to newsletter"
                >
                  <Send size={18} aria-hidden="true" />
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="text-text-muted text-[10px] uppercase tracking-[0.3em]">
            © {new Date().getFullYear()} Vishwakarma Wood Carvings. All rights reserved.
          </p>
          <nav aria-label="Legal links">
            <ul className="flex gap-6">
              <li>
                <a href="#" className="text-[10px] uppercase tracking-[0.2em] text-text-muted hover:text-primary transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-[10px] uppercase tracking-[0.2em] text-text-muted hover:text-primary transition-colors">
                  Terms of Service
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
