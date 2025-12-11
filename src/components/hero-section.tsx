"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { artistData } from '@/lib/data';
import Image from 'next/image';
import { getHeroImages } from '@/lib/placeholder-images';
import Link from 'next/link';
import { Button } from './ui/button';

const heroImages = getHeroImages();

export function HeroSection() {
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    if (heroImages.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="hero" className="relative h-screen overflow-hidden">
      {/* Background Images with Ken Burns Effect */}
      <AnimatePresence mode="wait">
        {heroImages.map((img, idx) => (
          idx === currentImage && (
            <motion.div
              key={img.id}
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1.2 }}
              exit={{ opacity: 0, scale: 1 }}
              transition={{ duration: 2, ease: 'easeInOut' }}
              className="absolute inset-0"
            >
              <Image
                src={img.imageUrl}
                alt={img.description}
                data-ai-hint={img.imageHint}
                fill
                className="object-cover"
                priority={idx === 0}
                quality={90}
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
            className="space-y-6"
          >
            {/* Main Title */}
            <motion.h1
              className="font-headline text-6xl md:text-8xl lg:text-9xl font-bold text-white drop-shadow-2xl tracking-tight"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.7 }}
            >
              EVA NYANGASI
            </motion.h1>

            {/* Tagline */}
            <motion.p
              className="text-xl md:text-2xl lg:text-3xl text-accent font-light max-w-4xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.9 }}
            >
              {artistData.tagline}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center pt-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1.1 }}
            >
              <Link
                href="#biography"
                className="group relative px-8 py-4 bg-primary text-primary-foreground rounded-full font-semibold text-lg transition-all hover:scale-105 hover:shadow-2xl hover:shadow-primary/50 overflow-hidden"
              >
                <span className="relative z-10">Discover My Story</span>
                <div className="absolute inset-0 bg-gradient-to-r from-accent to-yellow-600 opacity-0 group-hover:opacity-100 transition-opacity" />
              </Link>
              
              <Link
                href="#contact"
                className="px-8 py-4 bg-white/10 backdrop-blur-md text-white border-2 border-white/30 rounded-full font-semibold text-lg transition-all hover:bg-white/20 hover:border-white/50 hover:scale-105"
              >
                Book Me
              </Link>
            </motion.div>

            {/* Image Indicators */}
            {heroImages.length > 1 && (
                <motion.div
                className="flex gap-2 justify-center pt-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.3 }}
                >
                {heroImages.map((_, idx) => (
                    <button
                    key={idx}
                    onClick={() => setCurrentImage(idx)}
                    className={`h-1.5 rounded-full transition-all ${
                        idx === currentImage
                        ? 'w-12 bg-primary'
                        : 'w-6 bg-white/50 hover:bg-white/70'
                    }`}
                    aria-label={`View image ${idx + 1}`}
                    />
                ))}
                </motion.div>
            )}
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 1 }}
      >
        <a href="#biography" aria-label="Scroll down">
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              repeatType: 'loop',
            }}
          >
            <ChevronDown className="w-10 h-10 text-white/50" />
          </motion.div>
        </a>
      </motion.div>
    </section>
  );
}
