
"use client";

import { motion, useScroll, useTransform } from 'framer-motion';
import { Quote, Music } from 'lucide-react';
import { artistData } from '@/lib/data';
import Image from 'next/image';
import { getPlaceholderImage } from '@/lib/placeholder-images';
import { useRef } from 'react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      ease: 'easeOut',
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

export function BiographySection() {
  const profileImage = getPlaceholderImage(artistData.images.profileId);
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);

  return (
    <section id="biography" className="relative overflow-hidden bg-background py-20 md:py-28">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="text-center mb-10 md:mb-16"
        >
          <h2 className="font-headline text-4xl sm:text-5xl font-bold text-primary mb-4">
            About Eva
          </h2>
          <div className="w-24 h-1 bg-accent mx-auto" />
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-5 gap-8 md:gap-12 lg:gap-16 items-center mb-12 md:mb-20">
          {/* Left Column - Image */}
          {profileImage && (
             <div ref={containerRef} className="relative lg:col-span-2 aspect-[4/5] rounded-3xl overflow-hidden shadow-xl border-2 border-card/60">
                <motion.div
                    className="absolute inset-0"
                    style={{ y }}
                >
                    <Image
                        src={profileImage.imageUrl}
                        alt={profileImage.description}
                        data-ai-hint={profileImage.imageHint}
                        fill
                        className="object-cover"
                        sizes="(max-width: 1024px) 100vw, 40vw"
                        quality={90}
                    />
                </motion.div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
            </div>
          )}

          {/* Right Column - Text Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="space-y-6 lg:col-span-3"
          >
            <motion.div variants={itemVariants}>
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                {artistData.biography.short}
              </p>
            </motion.div>

            <motion.div variants={itemVariants} className="space-y-4">
              <h3 className="font-headline text-2xl md:text-3xl font-bold text-foreground flex items-center gap-3">
                <Music className="w-7 h-7 text-primary" />
                The Journey
              </h3>
              <p className="text-base text-muted-foreground leading-relaxed">
                {artistData.biography.journey}
              </p>
            </motion.div>
          </motion.div>
        </div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="relative p-6 md:p-10 bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl border border-primary/20 max-w-4xl mx-auto text-center"
        >
          <Quote className="absolute top-4 left-4 w-6 h-6 md:w-8 md:h-8 text-primary/30" />
          <Quote className="absolute bottom-4 right-4 w-6 h-6 md:w-8 md:h-8 text-primary/30" />
          <p className="text-xl md:text-2xl font-medium text-foreground italic leading-relaxed">
            "{artistData.biography.quote}"
          </p>
        </motion.div>
      </div>
    </section>
  );
}
