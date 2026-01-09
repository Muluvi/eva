
"use client";

import { motion } from 'framer-motion';
import { BookOpenCheck } from 'lucide-react';
import { artistData } from '@/lib/data';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3,
      delayChildren: 0.2,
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

export function FaithTestimonySection() {
  return (
    <section id="testimony" className="bg-background py-16 md:py-20">
        <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="container mx-auto px-4 md:px-6 max-w-3xl text-center"
        >
            <motion.div variants={itemVariants} className="mb-8">
                <BookOpenCheck className="w-12 h-12 md:w-16 md:h-16 text-primary mx-auto" />
            </motion.div>
            <motion.h2
                variants={itemVariants}
                className="font-headline text-3xl md:text-4xl font-bold text-foreground mb-6"
            >
                A Testament of Faith
            </motion.h2>
            <motion.p
                variants={itemVariants}
                className="text-base md:text-lg text-muted-foreground leading-relaxed"
            >
                {artistData.biography.testimony}
            </motion.p>
        </motion.div>
    </section>
  );
}
