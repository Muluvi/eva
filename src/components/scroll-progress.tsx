'use client';

import { useScrollProgress } from '@/hooks/use-scroll-progress';
import { motion } from 'framer-motion';

export function ScrollProgress() {
  const { scrollProgress } = useScrollProgress();

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 bg-accent origin-left z-50"
      style={{ scaleX: scrollProgress / 100 }}
    />
  );
}
