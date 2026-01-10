
"use client";

import { motion } from 'framer-motion';
import { artistData } from '@/lib/data';
import { ScrollingLogos } from './scrolling-logos';

export function ConnectSection() {
  return (
    <section id="connect" className="bg-background py-12 md:py-20">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="text-center mb-10 md:mb-12"
        >
            <h2 className="font-headline text-3xl sm:text-5xl font-bold text-primary mb-4">
                Connect
            </h2>
            <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
                Follow Eva's journey and ministry across all major platforms.
            </p>
            <div className="w-24 h-1 bg-primary mx-auto mt-6" />
        </motion.div>
        
        <ScrollingLogos items={artistData.socialMedia} size="small" />
      </div>
    </section>
  );
}
