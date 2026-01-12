
"use client";

import { motion } from 'framer-motion';
import { artistData } from '@/lib/data';
import { ListenCarousel } from './listen-carousel';

export function ListenSection() {
  return (
    <section id="listen" className="relative bg-background overflow-hidden py-12 md:py-20">
      <div 
        className="absolute inset-0 bg-secondary/10 backdrop-blur-xl border-y border-border/20"
        style={{
            maskImage: 'linear-gradient(to bottom, transparent 0%, black 10%, black 90%, transparent 100%)'
        }}
      />
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="text-center mb-4 md:mb-6"
        >
            <h2 className="font-headline text-3xl sm:text-5xl font-bold text-primary mb-4 text-glow">
                Listen
            </h2>
            <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
                Stream Eva's music on your favorite platform.
            </p>
        </motion.div>
        
        <ListenCarousel items={artistData.streamingPlatforms} />
      </div>
    </section>
  );
}
