
"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getHeroImages } from '@/lib/placeholder-images';
import Image from 'next/image';

const heroImages = getHeroImages();
const IMAGE_INTERVAL = 5000; // 5 seconds
const TRANSITION_DURATION = 1.0; // 1 second for a faster cross-fade

export function HeroSection() {
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    if (heroImages.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length);
    }, IMAGE_INTERVAL);
    return () => clearInterval(interval);
  }, [heroImages.length]);

  return (
    <section id="hero" className="relative h-screen overflow-hidden bg-black">
      {/* Background Images */}
      <AnimatePresence initial={false}>
        <motion.div
          key={currentImage}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: TRANSITION_DURATION, ease: 'easeInOut' }}
          className="absolute inset-0"
        >
          <Image
            src={heroImages[currentImage].imageUrl}
            alt={heroImages[currentImage].description}
            data-ai-hint={heroImages[currentImage].imageHint}
            fill
            className="object-contain"
            priority // Prioritize loading for all images in the carousel
            quality={100}
            sizes="100vw"
          />
        </motion.div>
      </AnimatePresence>

      {/* Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-black/30" />

      {/* Content */}
      <div className="absolute inset-0 flex items-end justify-center pb-24 md:pb-32">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            {/* Main Title */}
            <motion.h1
              className="font-headline text-6xl md:text-7xl lg:text-8xl font-bold text-white drop-shadow-[0_10px_25px_rgba(0,0,0,0.9)] tracking-tight"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.7 }}
            >
              EVA NYANGASI
            </motion.h1>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
