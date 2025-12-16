
'use client';

import { motion } from 'framer-motion';
import { placeholderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import { Camera } from 'lucide-react';

const galleryImageIds = ['hero-1', 'hero-2', 'hero-3', 'bio-pic', 'parallax-1', 'parallax-2'];
const galleryImages = galleryImageIds.map(id => placeholderImages.find(img => img.id === id)).filter(Boolean);

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      type: 'spring',
      stiffness: 260,
      damping: 20,
    },
  },
};

export function GallerySection() {
  return (
    <section id="gallery" className="bg-background py-24">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="font-headline text-5xl font-bold text-primary">
            Gallery
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mt-4">
            A glimpse into the journey and ministry
          </p>
          <div className="w-24 h-1 bg-accent mx-auto mt-6" />
        </motion.div>

        <motion.div
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {galleryImages.map((image) => (
            image && (
              <motion.div
                key={image.id}
                variants={itemVariants}
                className="group relative aspect-[4/5] rounded-xl overflow-hidden shadow-lg border-2 border-transparent hover:border-accent/50 transition-all"
              >
                <Image
                  src={image.imageUrl}
                  alt={image.description}
                  data-ai-hint={image.imageHint}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Camera className="w-12 h-12 text-white/80" />
                </div>
              </motion.div>
            )
          ))}
        </motion.div>
      </div>
    </section>
  );
}
