import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="fixed right-4 top-1/2 -translate-y-1/2 h-64 w-[2px] bg-gray-200 z-[100] hidden lg:block rounded-full overflow-hidden">
      <motion.div 
        className="w-full bg-accent origin-top"
        style={{ scaleY }}
      />
    </div>
  );
};

export default ScrollProgress;
