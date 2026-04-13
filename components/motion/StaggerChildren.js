'use client';

import { motion } from 'framer-motion';

export default function StaggerChildren({ children, staggerDelay = 0.08, initialDelay = 0 }) {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: staggerDelay,
        delayChildren: initialDelay,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 16 },
    show: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.5,
        ease: [0.22, 1, 0.36, 1]
      }
    },
  };

  // Note: For StaggerChildren to work, the direct children must be motion components
  // or the children must be wrapped in a way that transmits the variants.
  // We'll use a wrapper approach if needed, but standard is to have children accept variants.
  
  return (
    <motion.div
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
    >
      {Array.isArray(children) ? children.map((child, i) => (
        <motion.div key={i} variants={item}>
          {child}
        </motion.div>
      )) : children}
    </motion.div>
  );
}
