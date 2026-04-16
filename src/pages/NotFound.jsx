import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const NotFound = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-[#FAF9F6] flex items-center justify-center text-center px-6"
      aria-label="Page not found"
    >
      <div>
        <span className="block text-[10rem] serif text-primary opacity-10 leading-none select-none" aria-hidden="true">
          404
        </span>
        <div style={{ marginTop: '-4rem' }}>
          <span className="text-accent font-bold tracking-[0.3em] uppercase text-sm mb-4 block">
            Page Not Found
          </span>
          <h1 className="text-5xl text-primary mb-4">
            Lost in the Workshop
          </h1>
          <p className="text-text-muted max-w-md mx-auto mb-8 leading-relaxed">
            The page you're looking for has drifted away like wood shavings in the wind. 
            Let's guide you back to our collection.
          </p>
          <Link to="/" aria-label="Return to homepage">
            <button className="btn-primary flex items-center gap-3 mx-auto">
              <ArrowLeft size={18} />
              Back to Home
            </button>
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default NotFound;
