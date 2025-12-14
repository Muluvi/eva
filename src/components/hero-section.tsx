
"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getHeroImages } from '@/lib/placeholder-images';
import Image from 'next/image';

const heroImages = getHeroImages();
const IMAGE_INTERVAL = 6000; // 6 seconds
const ANIMATION_DURATION = 6; // 6 seconds

export function HeroSection() {
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    if (heroImages.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length);
    }, IMAGE_INTERVAL);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="hero" className="relative h-screen overflow-hidden bg-black">
      {/* Background Images with Ken Burns Effect */}
      <AnimatePresence>
        {heroImages.map((img, idx) => (
          idx === currentImage && (
            <motion.div
              key={img.id}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: ANIMATION_DURATION, ease: 'linear' }}
              className="absolute inset-0"
            >
              <Image
                src={img.imageUrl}
                alt={img.description}
                data-ai-hint={img.imageHint}
                fill
                className="object-cover"
                priority // Preload all hero images to avoid blurriness
                quality={100}
              />
            </motion.div>
          )
        ))}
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
              className="font-headline text-5xl md:text-7xl lg:text-8xl font-bold text-white drop-shadow-[0_10px_25px_rgba(0,0,0,0.9)] tracking-tight"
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
