
"use client";

import { motion } from 'framer-motion';
import { Quote, Music } from 'lucide-react';
import { artistData } from '@/lib/data';
import Image from 'next/image';
import { getPlaceholderImage } from '@/lib/placeholder-images';
import { ParallaxSection } from './parallax-section';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

export function BiographySection() {
  const profileImage = getPlaceholderImage(artistData.images.profileId);
  return (
    <section id="biography" className="relative overflow-hidden bg-background">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 md:px-6 relative z-10 py-24">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="font-headline text-5xl font-bold text-primary mb-4">
            About Eva
          </h2>
          <div className="w-24 h-1 bg-accent mx-auto" />
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16 items-center mb-16">
          {/* Left Column - Image */}
          {profileImage && (
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="relative lg:col-span-2"
            >
                <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl transition-all duration-300 hover:shadow-accent/20 border-4 border-card/80">
                <Image
                    src={profileImage.imageUrl}
                    alt={profileImage.description}
                    data-ai-hint={profileImage.imageHint}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                </div>
            </motion.div>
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
              <p className="text-lg text-muted-foreground leading-relaxed">
                {artistData.biography.short}
              </p>
            </motion.div>

            <motion.div variants={itemVariants} className="space-y-4">
              <h3 className="font-headline text-2xl font-bold text-foreground flex items-center gap-3">
                <Music className="w-7 h-7 text-primary" />
                The Journey
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {artistData.biography.journey}
              </p>
            </motion.div>
          </motion.div>
        </div>
        
        <motion.div
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="relative p-8 md:p-12 bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl border border-primary/20 max-w-4xl mx-auto text-center"
        >
          <Quote className="absolute top-4 left-4 md:top-6 md:left-6 w-8 h-8 text-primary/30" />
          <Quote className="absolute bottom-4 right-4 md:bottom-6 md:right-6 w-8 h-8 text-primary/30" />
          <p className="text-xl md:text-2xl font-medium text-foreground italic leading-relaxed">
            "{artistData.biography.quote}"
          </p>
        </motion.div>
      </div>

      <ParallaxSection imageId="bio-parallax" />

      <div className="container mx-auto px-4 md:px-6 relative z-10 py-24">
         <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto text-center space-y-6"
        >
            <h3 className="font-headline text-2xl font-bold text-foreground">A Testament of Faith</h3>
            <p className="text-muted-foreground leading-relaxed">{artistData.biography.music}</p>
            <p className="text-muted-foreground leading-relaxed">{artistData.biography.testimony}</p>
        </motion.div>
      </div>
    </section>
  );
}
