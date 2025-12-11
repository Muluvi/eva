"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { getHeroImages } from "@/lib/placeholder-images";

const heroImages = getHeroImages();

export function HeroSection() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (heroImages.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % heroImages.length);
    }, 5000); // Change image every 5 seconds
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="hero" className="relative h-screen w-full overflow-hidden">
      <AnimatePresence initial={false}>
        <motion.div
          key={index}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          {heroImages[index] && (
            <Image
              src={heroImages[index].imageUrl}
              alt={heroImages[index].description}
              data-ai-hint={heroImages[index].imageHint}
              fill
              className="object-cover"
              priority={index === 0}
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent" />
        </motion.div>
      </AnimatePresence>
      <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-white p-4">
        <motion.h1
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="font-headline text-5xl font-extrabold tracking-tight md:text-7xl lg:text-8xl"
          style={{ textShadow: '2px 2px 8px rgba(0,0,0,0.7)' }}
        >
          Eva Nyangasi
        </motion.h1>
        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="mt-4 max-w-2xl text-lg text-neutral-200 md:text-xl"
          style={{ textShadow: '1px 1px 4px rgba(0,0,0,0.7)' }}
        >
          Gospel Artist &amp; Worship Leader
        </motion.p>
      </div>
    </section>
  );
}
