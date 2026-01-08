
"use client";

import { motion } from 'framer-motion';
import { allSocials } from '@/lib/data';
import { Icons, IconName } from './icons';
import { ArrowRight } from 'lucide-react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      ease: 'easeOut',
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 100 },
  },
};

export function SocialGridSection() {
  return (
    <section id="connect" className="bg-background py-20 md:py-28">
      <div className="container mx-auto px-4 md:px-6">

        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="text-center mb-10 md:mb-16"
        >
            <h2 className="font-headline text-4xl sm:text-5xl font-bold text-primary mb-4">
                Listen & Connect
            </h2>
            <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
                Follow Eva's journey and ministry across all major platforms.
            </p>
            <div className="w-24 h-1 bg-primary mx-auto mt-6" />
        </motion.div>
        
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 md:gap-6 max-w-4xl mx-auto"
        >
          {allSocials.map((platform) => {
            const Icon = Icons[platform.icon as IconName];
            return (
              <motion.a
                key={platform.name}
                href={platform.url}
                target="_blank"
                rel="noopener noreferrer"
                variants={itemVariants}
                whileHover={{ scale: 1.05, y: -5, transition: { type: 'spring', stiffness: 300 } }}
                whileTap={{ scale: 0.98 }}
                className="group flex items-center justify-between p-4 rounded-xl bg-primary/5 border border-border/70 hover:border-primary/50 hover:bg-primary/10 transition-all duration-300 shadow-sm"
              >
                <div className="flex items-center gap-3">
                  <Icon className="h-6 w-auto text-foreground" />
                  <span className="font-medium text-foreground text-sm md:text-base">
                    {platform.name}
                  </span>
                </div>
                <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-transform" />
              </motion.a>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
