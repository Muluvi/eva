
"use client";

import { motion } from 'framer-motion';
import { getPlaceholderImage } from '@/lib/placeholder-images';
import Image from 'next/image';

const heroImage = getPlaceholderImage('hero-1');

const titleWords = ["EVA", "NYANGASI"];

const titleVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.2,
      ease: 'easeOut',
    },
  },
};

const letterVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring',
      damping: 12,
      stiffness: 100,
      ease: 'easeOut',
    },
  },
};

const subtitleVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            delay: 0.8,
            duration: 0.8,
            ease: 'easeOut',
        },
    },
};

export function HeroSection() {

  if (!heroImage) return null;

  return (
    <section id="hero" className="relative h-screen overflow-hidden bg-black">
      {/* Background Image */}
      <div className="absolute inset-0">
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            data-ai-hint={heroImage.imageHint}
            fill
            className="object-cover"
            priority
            quality={100}
            sizes="100vw"
          />
      </div>

      {/* Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-black/30" />

      {/* Content */}
      <div className="absolute inset-0 flex items-end justify-center text-center pb-20 md:pb-28">
        <div className="container mx-auto px-4">
            {/* Main Title */}
            <motion.h1
              variants={titleVariants}
              initial="hidden"
              animate="visible"
              className="font-headline text-6xl sm:text-7xl md:text-8xl font-extrabold text-white drop-shadow-[0_10px_25px_rgba(0,0,0,0.9)] tracking-tight relative overflow-hidden animate-shine"
              style={{
                textShadow:
                  '0 0 5px hsl(var(--primary) / 0.5), 0 0 10px hsl(var(--primary) / 0.5), 0 0 15px hsl(var(--primary) / 0.3), 0 0 20px hsl(var(--primary) / 0.3)',
              }}
              aria-label="EVA NYANGASI"
            >
              <div className="inline-block">
                {titleWords[0].split("").map((char, charIndex) => (
                  <motion.span
                    key={charIndex}
                    variants={letterVariants}
                    className="inline-block"
                  >
                    {char}
                  </motion.span>
                ))}
              </div>
              <div className="inline-block">&nbsp;</div>
              <div className="inline-block">
                {titleWords[1].split("").map((char, charIndex) => (
                  <motion.span
                    key={charIndex}
                    variants={letterVariants}
                    className="inline-block"
                  >
                    {char}
                  </motion.span>
                ))}
              </div>
            </motion.h1>

            {/* Subtitle */}
            <motion.p 
                variants={subtitleVariants}
                initial="hidden"
                animate="visible"
                className="mt-4 text-base md:text-xl font-light text-white/80 tracking-wider drop-shadow-[0_5px_15px_rgba(0,0,0,0.8)]"
            >
                Gospel Artist & Worship Leader
            </motion.p>
        </div>
      </div>
    </section>
  );
}
